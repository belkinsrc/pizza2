import { Controller, Get } from '@nestjs/common';
import { ProductService } from './product.service';
import type { TGetAllProductsResponse } from '@pizza/contracts/domain/product';

@Controller('products')
class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  async getAllProducts(): Promise<TGetAllProductsResponse> {
    const products = await this.productService.products();
    return products;
  }
}

export { ProductController };
