import { Injectable } from '@nestjs/common';
import { Prisma, Product } from 'generated/prisma/client';
import { PrismaService } from 'src/modules/common/prisma/prisma.service';

@Injectable()
class ProductService {
  constructor(private prismaService: PrismaService) {}
  async products(params: {
    skip?: number;
    take?: number;
    cursor?: Prisma.ProductWhereUniqueInput;
    where?: Prisma.ProductWhereInput;
    orderBy?: Prisma.ProductOrderByWithRelationInput;
  }): Promise<Product[] | null> {
    const { skip, take, cursor, where, orderBy } = params;
    return this.prismaService.product.findMany({
      skip,
      take,
      cursor,
      where,
      orderBy,
    });
  }
}

export { ProductService };
