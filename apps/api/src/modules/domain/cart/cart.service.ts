import crypto from 'crypto';
import { Injectable } from '@nestjs/common';
import {
  type TAddProductToCartDto,
  AddProductToCartSchema,
} from '@pizza/contracts/types/cart';
import { RedisService } from '../../common/redis/redis.service';

@Injectable()
class CartService {
  constructor(private readonly redisService: RedisService) {}

  async addProductToCart(product: TAddProductToCartDto, cartToken: string) {
    await this.redisService.client.lPush(
      `cart:guest:${cartToken}`,
      JSON.stringify(product),
    );
  }

  async getCart(cartToken: string): Promise<TAddProductToCartDto[]> {
    const rawValue = await this.redisService.client.lRange(
      `cart:guest:${cartToken}`,
      0,
      -1,
    );

    return rawValue.flatMap((str) => {
      const result = AddProductToCartSchema.safeParse(JSON.parse(str));

      if (!result.success) {
        console.error(
          'Невалидная позиция в корзине гостя, запись пропущена: ' +
            result.error.message,
        );
        return [];
      }

      return [result.data];
    });
  }

  generateToken() {
    const uuid = crypto.randomUUID();
    return uuid;
  }
}

export { CartService };
