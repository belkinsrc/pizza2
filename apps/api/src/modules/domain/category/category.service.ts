import { Injectable } from '@nestjs/common';
import { Category, Prisma } from 'generated/prisma/client';
import { PrismaService } from 'src/modules/common/prisma/prisma.service';

@Injectable()
class CategoryService {
  constructor(private prismaService: PrismaService) {}
  async categories(params: {
    skip?: number;
    take?: number;
    cursor?: Prisma.CategoryWhereUniqueInput;
    where?: Prisma.CategoryWhereInput;
    orderBy?: Prisma.CategoryOrderByWithRelationInput;
  }): Promise<Category[] | null> {
    const { skip, take, cursor, where, orderBy } = params;
    return this.prismaService.category.findMany({
      skip,
      take,
      cursor,
      where,
      orderBy,
    });
  }
}

export { CategoryService };
