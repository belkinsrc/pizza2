import { Controller, Get } from '@nestjs/common';
import { ProductService } from './product.service';
import type { TGetAllProductsResponseDto } from '@pizza/contracts/domain/product';
import { toDto } from './mappers/product.mapper';

@Controller('products')
class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  async getAllProducts(): Promise<TGetAllProductsResponseDto> {
    const products = await this.productService.products({});
    return toDto(products);
  }
}

export { ProductController };
