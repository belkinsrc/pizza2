import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Post,
  Req,
  Res,
} from '@nestjs/common';
import parsePhoneNumber from 'libphonenumber-js';
import { SessionService } from './session.service';
import type { Request, Response } from 'express';
import { COOKIES, type TCookies } from '@pizza/contracts/cookies';

@Controller('auth')
class SessionController {
  constructor(private sessionService: SessionService) {}

  @Get('me')
  async me(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const sessionToken = req.signedCookies[COOKIES.sessionToken] as TCookies;

    const session = await this.sessionService.getSession(sessionToken);

    if (session) {
      res.status(HttpStatus.OK);
      return;
    }
    res.status(HttpStatus.UNAUTHORIZED);
  }

  @Post('logout')
  async logout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const sessionToken = req.signedCookies[COOKIES.sessionToken] as
      | TCookies
      | undefined;
    if (sessionToken) {
      await this.sessionService.expireSession(sessionToken);
    } else {
      res.status(HttpStatus.BAD_REQUEST);
    }

    res.clearCookie(COOKIES.sessionToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      path: '/',
    });
  }

  @Post('verification/request-code')
  async requestCode(
    @Body() body: { phone: string },
    @Res({ passthrough: true }) response: Response,
  ) {
    const phoneNumber = parsePhoneNumber(body.phone, 'RU');
    if (phoneNumber) {
      const token = await this.sessionService.createSession(phoneNumber.number);
      response.cookie(COOKIES.sessionToken, token, {
        httpOnly: true,
        secure: true,
        signed: true,
        sameSite: 'lax',
      });
      return;
    }
    response.status(HttpStatus.BAD_REQUEST);
  }
}

export { SessionController };
