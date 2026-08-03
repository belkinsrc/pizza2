import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Patch,
  Post,
  Req,
  Res,
} from '@nestjs/common';
import type { Response, Request } from 'express';
import type {
  TAddProductToCartDto,
  TGetCartResponse,
  TUpdateCartItemQuantityDto,
} from '@pizza/contracts/types/cart';
import { CartService } from './cart.service';

@Controller('cart/items')
class CartController {
  readonly COOKIE_TOKEN = 'CART_TOKEN';

  constructor(private readonly cartService: CartService) {}

  @Get()
  async get(@Req() req: Request): Promise<TGetCartResponse> {
    if (!req.signedCookies[this.COOKIE_TOKEN]) {
      return { products: [], totalPrice: 0 };
    }
    return await this.cartService.getCart(
      req.signedCookies[this.COOKIE_TOKEN] as string,
    );
  }

  @Post()
  async add(
    @Req() req: Request,
    @Res({ passthrough: true })
    res: Response,
    @Body() addProductDto: TAddProductToCartDto,
  ) {
    const token = req.signedCookies[this.COOKIE_TOKEN]
      ? (req.signedCookies[this.COOKIE_TOKEN] as string)
      : this.cartService.generateToken();

    if (!req.signedCookies[this.COOKIE_TOKEN]) {
      res.cookie(this.COOKIE_TOKEN, token, {
        httpOnly: true,
        secure: false,
        signed: true,
        sameSite: 'lax',
      });
    }
    await this.cartService.addProductToCart(addProductDto, token);
  }

  @Patch(':id')
  async updateQuantity(
    @Param('id') id: number,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
    @Body() updateCartItemQuantityDto: TUpdateCartItemQuantityDto,
  ) {
    const cartToken = req.signedCookies[this.COOKIE_TOKEN] as
      | string
      | undefined;

    if (!cartToken) {
      res.status(HttpStatus.BAD_REQUEST);
      return;
    }
    return await this.cartService.updateItemQuantity(
      cartToken,
      id,
      updateCartItemQuantityDto,
    );
  }

  @Delete(':id')
  async delete(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
    @Param('id') itemId: number,
  ) {
    const cartToken = req.signedCookies[this.COOKIE_TOKEN] as
      | string
      | undefined;

    if (!cartToken) {
      res.status(HttpStatus.BAD_REQUEST);
      return;
    }
    await this.cartService.deleteItem(cartToken, itemId);
  }
}

export { CartController };
