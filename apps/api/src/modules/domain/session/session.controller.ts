import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpException,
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
  @HttpCode(HttpStatus.NO_CONTENT)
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
  @HttpCode(HttpStatus.NO_CONTENT)
  async requestCode(
    @Body() body: { phone: string },
    @Res({ passthrough: true }) response: Response,
  ) {
    const phoneNumber = parsePhoneNumber(body.phone, 'RU');
    if (phoneNumber) {
      const verificationToken = await this.sessionService.createVerification(
        phoneNumber.number,
      );
      response.cookie(COOKIES.verificationToken, verificationToken, {
        httpOnly: true,
        secure: true,
        signed: true,
        sameSite: 'lax',
      });
      return;
    }
    response.status(HttpStatus.BAD_REQUEST);
  }

  @Post('verification/verify-code')
  @HttpCode(HttpStatus.NO_CONTENT)
  async verifyCode(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
    @Body() body: { code: string },
  ) {
    const verificationToken = req.signedCookies[COOKIES.verificationToken] as
      | TCookies
      | undefined;

    if (!verificationToken) {
      res.status(HttpStatus.BAD_REQUEST);
      return;
    }

    const code = body.code;
    const result = await this.sessionService.verifyCode(
      verificationToken,
      code,
    );

    if (result.isVerified) {
      const phoneNumber = result.data.phoneNumber;
      const sessionToken = await this.sessionService.createSession(phoneNumber);

      res.cookie(COOKIES.sessionToken, sessionToken, {
        httpOnly: true,
        secure: true,
        signed: true,
        sameSite: 'lax',
      });
      return;
    }

    if (result.isError) {
      throw new HttpException(result.error.message, result.error.statusCode);
    }
  }
}

export { SessionController };
