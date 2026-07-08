import { Controller, Get } from '@nestjs/common';
import { ProductService } from './product.service';
import type { TGetAllProductsResponseDto } from '@pizza/contracts/types/product';
import { ProductMapper } from './product.mapper';

@Controller('products')
class ProductController extends ProductMapper {
  constructor(private readonly productService: ProductService) {
    super();
  }

  @Get()
  async getAllProducts(): Promise<TGetAllProductsResponseDto> {
    const products = await this.productService.products({});
    return this.toDto(products);
  }
}

export { ProductController };
