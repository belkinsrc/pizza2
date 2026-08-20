import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { Prisma } from '../../../../generated/prisma/client';

const productListInclude = { productVariant: true } as const;

type ProductListItem = Prisma.ProductGetPayload<{
  include: typeof productListInclude;
}>;

@Injectable()
class ProductService {
  constructor(private prismaService: PrismaService) {}

  async products(params: {
    skip?: number;
    take?: number;
    cursor?: Prisma.ProductWhereUniqueInput;
    where?: Prisma.ProductWhereInput;
    orderBy?: Prisma.ProductOrderByWithRelationInput;
  }): Promise<ProductListItem[]> {
    const { skip, take, cursor, where, orderBy } = params;
    return this.prismaService.product.findMany({
      skip,
      take,
      cursor,
      where,
      orderBy,
      include: productListInclude,
    });
  }
}

export { ProductService };
export type { ProductListItem };
