import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { Prisma } from '../../../../generated/prisma/client';
import { type TGetAllProductsResponse } from '@pizza/contracts/domain/product';
import { toDto } from './mappers/product.mapper';

const productListSelect = {
  id: true,
  title: true,
  basePrice: true,
  baseImage: true,
  ingredientDescription: true,
  createdAt: true,
  type: true,
  productVariants: {
    select: {
      id: true,
      size: true,
      dough: true,
      volume: true,
      image: true,
      price: true,
      createdAt: true,
    },
  },
} as const;

type ProductListItem = Prisma.ProductGetPayload<{
  select: typeof productListSelect;
}>;

@Injectable()
class ProductService {
  constructor(private prismaService: PrismaService) {}

  async products(): Promise<TGetAllProductsResponse> {
    const result = await this.prismaService.product.findMany({
      select: productListSelect,
    });
    return toDto(result);
  }
}

export { ProductService };
export type { ProductListItem };
