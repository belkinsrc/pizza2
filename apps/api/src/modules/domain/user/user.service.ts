import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
class UserService {
  constructor(private prismaService: PrismaService) {}

  async createUser(phoneNumber: string) {
    await this.prismaService.user.create({
      data: { phoneNumber, cart: { create: {} } },
    });
  }

  async hasUser(phoneNumber: string) {
    const result = await this.prismaService.user.findUnique({
      where: { phoneNumber },
    });
    return Boolean(result);
  }
}

export { UserService };
