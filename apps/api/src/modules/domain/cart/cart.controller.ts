import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  Res,
} from '@nestjs/common';
import type { Response, Request } from 'express';
import type {
  TAddProductToCartDto,
  TGetCartDto,
  TUpdateCartItemQuantityDto,
} from '@pizza/contracts/domain/cart';
import { CartService } from './cart.service';
import { generateToken } from '../../../common/utils/generate-token';
import { COOKIES, type TCookies } from '@pizza/contracts/cookies';
import { SessionService } from '../session/session.service';

@Controller('cart/items')
class CartController {
  constructor(
    private readonly cartService: CartService,
    private readonly sessionService: SessionService,
  ) {}

  @Get()
  async get(@Req() req: Request): Promise<TGetCartDto> {
    const authorizedToken = req.signedCookies[COOKIES.sessionToken] as
      | TCookies
      | undefined;
    const guestToken = req.signedCookies[COOKIES.guestToken] as
      | TCookies
      | undefined;

    if (authorizedToken) {
      const session = await this.sessionService.getSession(authorizedToken);
      if (session) {
        const userPhoneNumber = session.userId;
        return (
          (await this.cartService.getCart(userPhoneNumber)) ?? {
            items: [],
            totalPrice: 0,
          }
        );
      }
    }
    if (guestToken) {
      return await this.cartService.getGuestCart(guestToken);
    }
    return { items: [], totalPrice: 0 };
  }

  @Post()
  async add(
    @Req() req: Request,
    @Res({ passthrough: true })
    res: Response,
    @Body() addProductDto: TAddProductToCartDto,
  ) {
    const authorizedToken = req.signedCookies[COOKIES.sessionToken] as
      | TCookies
      | undefined;
    const guestToken = req.signedCookies[COOKIES.guestToken] as
      | TCookies
      | undefined;

    if (authorizedToken) {
      const session = await this.sessionService.getSession(authorizedToken);
      if (!session) {
        res.status(HttpStatus.UNAUTHORIZED);
        return;
      }
      const userPhoneNumber = session.userId;
      await this.cartService.addProductToCart(addProductDto, userPhoneNumber);
      return;
    } else if (guestToken) {
      await this.cartService.addProductToGuestCart(addProductDto, guestToken);
      return;
    }
    const generatedGuestToken = generateToken();

    res.cookie(COOKIES.guestToken, generatedGuestToken, {
      httpOnly: true,
      secure: false,
      signed: true,
      sameSite: 'lax',
    });
    await this.cartService.addProductToGuestCart(
      addProductDto,
      generatedGuestToken,
    );
  }

  @Patch(':id')
  async updateQuantity(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
    @Body() updateCartItemQuantityDto: TUpdateCartItemQuantityDto,
  ) {
    const authorizedToken = req.signedCookies[COOKIES.sessionToken] as
      | TCookies
      | undefined;
    const guestToken = req.signedCookies[COOKIES.guestToken] as
      | TCookies
      | undefined;

    if (authorizedToken) {
      const session = await this.sessionService.getSession(authorizedToken);
      if (!session) {
        res.status(HttpStatus.UNAUTHORIZED);
        return;
      }
      const userPhoneNumber = session.userId;
      await this.cartService.updateItemQuantityInCart(
        userPhoneNumber,
        id,
        updateCartItemQuantityDto,
      );
      return;
    } else if (guestToken) {
      await this.cartService.updateItemQuantityInGuestCart(
        guestToken,
        id,
        updateCartItemQuantityDto,
      );
      return;
    }
    res.status(HttpStatus.BAD_REQUEST);
  }

  @Delete(':id')
  async delete(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
    @Param('id', ParseIntPipe) itemId: number,
  ) {
    const authorizedToken = req.signedCookies[COOKIES.sessionToken] as
      | TCookies
      | undefined;
    const guestToken = req.signedCookies[COOKIES.guestToken] as
      | TCookies
      | undefined;

    if (authorizedToken) {
      const session = await this.sessionService.getSession(authorizedToken);
      if (!session) {
        res.status(HttpStatus.UNAUTHORIZED);
        return;
      }
      const userPhoneNumber = session.userId;
      await this.cartService.deleteItemFromCart(userPhoneNumber, itemId);
      return;
    } else if (guestToken) {
      await this.cartService.deleteItemFromGuestCart(guestToken, itemId);
      return;
    }
    res.status(HttpStatus.BAD_REQUEST);
  }
}

export { CartController };
