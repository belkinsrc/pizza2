import { Body, Controller, Get, Post, Req, Res } from '@nestjs/common';
import type { Response, Request } from 'express';
import type { TAddProductToCartDto } from '@pizza/contracts/types/cart';
import { CartService } from './cart.service';

@Controller('cart')
class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  async get(@Req() req: Request) {
    if (!req.signedCookies['cartToken']) {
      return [];
    }
    return await this.cartService.getCart(
      req.signedCookies['cartToken'] as string,
    );
  }

  @Post()
  async add(
    @Req() req: Request,
    @Res({ passthrough: true })
    res: Response,
    @Body() addProductDto: TAddProductToCartDto,
  ) {
    const cartToken = req.signedCookies['cartToken']
      ? (req.signedCookies['cartToken'] as string)
      : this.cartService.generateToken();

    if (!req.signedCookies['cartToken']) {
      res.cookie('cartToken', cartToken, {
        httpOnly: true,
        secure: true,
        signed: true,
        sameSite: 'lax',
      });
    }

    await this.cartService.addProductToCart(addProductDto, cartToken);
  }
}

export { CartController };
