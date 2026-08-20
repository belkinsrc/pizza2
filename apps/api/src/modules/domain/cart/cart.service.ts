import { Injectable } from '@nestjs/common';
import {
  type TAddProductToCartDto,
  type TCartItem,
  type TGetCartDto,
  CartItemSchema,
  TUpdateCartItemQuantityDto,
} from '@pizza/contracts/domain/cart';
import { RedisService } from '../../common/redis/redis.service';
import { PrismaService } from '../../common/prisma/prisma.service';
import { calculateTotalPrice } from './utils/calculate-total-price';
import { calculateUnitPrice } from './utils/calculate-unit-price';
import { getItemVariant } from './utils/get-item-variant';
import { haveSameIngredientIds } from './utils/have-same-ingredient-ids';
import { cartSelect } from './model/consts';
import { toDto } from './mappers/cart.mapper';

@Injectable()
class CartService {
  readonly CART_REDIS_KEY_PREFIX = 'cart:guest:';

  constructor(
    private readonly redisService: RedisService,
    private readonly prismaService: PrismaService,
  ) {}

  async addProductToCart(
    addProductDto: TAddProductToCartDto,
    userPhoneNumber: string,
  ) {
    const cartResult = await this.prismaService.cart.findUniqueOrThrow({
      where: { ownerPhoneNumber: userPhoneNumber },
      select: { id: true },
    });
    const cartId = cartResult.id;
    const additionalIngredientIds = addProductDto.additionalIngredientIds ?? [];

    const existingItems = await this.prismaService.cartItem.findMany({
      where: { cartId, variantId: addProductDto.productVariantId },
      select: {
        id: true,
        additionalIngredients: { select: { id: true } },
      },
    });
    const matchingItem = existingItems.find((item) =>
      haveSameIngredientIds(
        item.additionalIngredients.map((ingredient) => ingredient.id),
        additionalIngredientIds,
      ),
    );

    if (matchingItem) {
      await this.prismaService.cartItem.update({
        where: { id: matchingItem.id },
        data: { quantity: { increment: 1 } },
      });
      return;
    }

    await this.prismaService.cartItem.create({
      data: {
        cartId,
        variantId: addProductDto.productVariantId,
        quantity: 1,
        additionalIngredients: {
          connect: additionalIngredientIds.map((id) => ({ id })),
        },
      },
    });
  }

  async addProductToGuestCart(
    addProductDto: TAddProductToCartDto,
    cartToken: string,
  ) {
    const additionalIngredientIds = addProductDto.additionalIngredientIds ?? [];
    const redisKey = `${this.CART_REDIS_KEY_PREFIX}${cartToken}`;

    const rawHash = await this.redisService.client.hGetAll(redisKey);
    const matchingItem = Object.values(rawHash)
      .map((str) => JSON.parse(str) as TCartItem)
      .find(
        (item) =>
          item.variant.id === addProductDto.productVariantId &&
          haveSameIngredientIds(
            item.additionalIngredients.map((ingredient) => ingredient.id),
            additionalIngredientIds,
          ),
      );

    if (matchingItem) {
      matchingItem.quantity += 1;
      matchingItem.totalPrice = calculateTotalPrice(
        matchingItem.unitPrice,
        matchingItem.quantity,
      );

      await this.redisService.client.hSet(
        redisKey,
        String(matchingItem.id),
        JSON.stringify(matchingItem),
      );
      return;
    }

    const rawVariant =
      await this.prismaService.productVariant.findUniqueOrThrow({
        where: { id: addProductDto.productVariantId },
        include: { product: true },
      });
    const additionalIngredients = await this.prismaService.ingredient.findMany({
      where: { id: { in: additionalIngredientIds } },
    });

    const { product, ...variant } = rawVariant;
    const itemVariant = getItemVariant(variant, product.type);
    const unitPrice = calculateUnitPrice(
      rawVariant.price,
      additionalIngredients,
    );
    const quantity = 1;
    const id = Date.now();

    const item: TCartItem = {
      id,
      quantity,
      unitPrice,
      totalPrice: calculateTotalPrice(unitPrice, quantity),
      variant: itemVariant,
      product,
      additionalIngredients,
      createdAt: new Date(),
    };

    await this.redisService.client.hSet(
      redisKey,
      String(id),
      JSON.stringify(item),
    );
  }

  async getCart(userPhoneNumber: string): Promise<TGetCartDto | null> {
    const cart = await this.prismaService.cart.findUnique({
      where: { ownerPhoneNumber: userPhoneNumber },
      select: cartSelect,
    });
    return toDto(cart);
  }

  async getGuestCart(cartToken: string): Promise<TGetCartDto> {
    const rawHash = await this.redisService.client.hGetAll(
      `${this.CART_REDIS_KEY_PREFIX}${cartToken}`,
    );

    const items = Object.values(rawHash).flatMap((str) => {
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

    const totalPrice = items.reduce(
      (total, current) => total + current.totalPrice,
      0,
    );

    return { items, totalPrice };
  }

  async updateItemQuantityInCart(
    userPhoneNumber: string,
    id: number,
    updateCartItemQuantityDto: TUpdateCartItemQuantityDto,
  ) {
    const cart = await this.prismaService.cart.findUniqueOrThrow({
      where: { ownerPhoneNumber: userPhoneNumber },
      select: { id: true },
    });

    await this.prismaService.cartItem.update({
      where: { id, cartId: cart.id },
      data: { quantity: updateCartItemQuantityDto.quantity },
    });
  }

  async updateItemQuantityInGuestCart(
    cartToken: string,
    id: number,
    updateCartItemQuantityDto: TUpdateCartItemQuantityDto,
  ) {
    const redisKey = `${this.CART_REDIS_KEY_PREFIX}${cartToken}`;
    const rawItem = await this.redisService.client.hGet(redisKey, String(id));

    if (!rawItem) {
      console.error('Позиция корзины гостя не найдена: ' + id);
      return;
    }

    const item = JSON.parse(rawItem) as TCartItem;
    item.quantity = updateCartItemQuantityDto.quantity;
    item.totalPrice = calculateTotalPrice(item.unitPrice, item.quantity);

    await this.redisService.client.hSet(
      redisKey,
      String(item.id),
      JSON.stringify(item),
    );
  }

  async deleteItemFromCart(userPhoneNumber: string, itemId: number) {
    const cart = await this.prismaService.cart.findUniqueOrThrow({
      where: { ownerPhoneNumber: userPhoneNumber },
      select: { id: true },
    });

    await this.prismaService.cartItem.delete({
      where: { id: itemId, cartId: cart.id },
    });
  }

  async deleteItemFromGuestCart(cartToken: string, itemId: number) {
    await this.redisService.client.hDel(
      `${this.CART_REDIS_KEY_PREFIX}${cartToken}`,
      String(itemId),
    );
  }
}

export { CartService };
