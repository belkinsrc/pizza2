import crypto from 'crypto';
import { Injectable } from '@nestjs/common';
import {
  type TAddProductToCartDto,
  TGetCartResponse,
  CartItemSchema,
  TUpdateCartItemQuantityDto,
} from '@pizza/contracts/types/cart';
import { RedisService } from '../../common/redis/redis.service';
import { PrismaService } from '../../common/prisma/prisma.service';
import { calculateItemTotalPrice } from './utils/calculate-item-total-price';

@Injectable()
class CartService {
  readonly CART_REDIS_KEY_PREFIX = 'cart:guest:';

  constructor(
    private readonly redisService: RedisService,
    private readonly prismaService: PrismaService,
  ) {}

  async addProductToCart(
    addProductDto: TAddProductToCartDto,
    cartToken: string,
  ) {
    const partsOfProduct = await this.prismaService.product.findUnique({
      where: { id: addProductDto.id },
      select: { title: true, price: true, image: true },
    });
    const product = Object.assign(
      { amount: 1, totalPrice: partsOfProduct?.price ?? 0 },
      addProductDto,
      partsOfProduct,
    );

    await this.redisService.client.hSet(
      `${this.CART_REDIS_KEY_PREFIX}${cartToken}`,
      product.id,
      JSON.stringify(product),
    );
  }

  async getCart(cartToken: string): Promise<TGetCartResponse> {
    const rawHash = await this.redisService.client.hGetAll(
      `${this.CART_REDIS_KEY_PREFIX}${cartToken}`,
    );

    const products = Object.values(rawHash).flatMap((str) => {
      const result = CartItemSchema.safeParse(JSON.parse(str));

      if (!result.success) {
        console.error(
          'Невалидная позиция в корзине гостя, запись пропущена: ' +
            result.error.message,
        );
        return [];
      }
      return [result.data];
    });

    const totalPrice = products.reduce(
      (total, current) => total + current.totalPrice,
      0,
    );

    return { products, totalPrice };
  }

  async updateItemQuantity(
    cartToken: string,
    id: number,
    updateCartItemQuantityDto: TUpdateCartItemQuantityDto,
  ) {
    const rawItem = await this.redisService.client.hGet(
      `${this.CART_REDIS_KEY_PREFIX}${cartToken}`,
      String(id),
    );
    const validationResult = CartItemSchema.safeParse(
      JSON.parse(rawItem || ''),
    );

    if (!validationResult.success) {
      console.error(
        'Ошибка валидации позиции корзины: ' + validationResult.error.message,
      );
      return;
    }
    const item = validationResult.data;
    item.amount = updateCartItemQuantityDto.quantity;
    item.totalPrice = calculateItemTotalPrice(item.price, item.amount);

    await this.redisService.client.hSet(
      `${this.CART_REDIS_KEY_PREFIX}${cartToken}`,
      item.id,
      JSON.stringify(item),
    );
  }

  async deleteItem(cartToken: string, itemId: number) {
    await this.redisService.client.hDel(
      `${this.CART_REDIS_KEY_PREFIX}${cartToken}`,
      String(itemId),
    );
  }

  generateToken() {
    const uuid = crypto.randomUUID();
    return uuid;
  }
}

export { CartService };
