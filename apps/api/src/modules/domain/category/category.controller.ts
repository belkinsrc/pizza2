import { Controller, Get } from '@nestjs/common';
import { CategoryService } from './category.service';
import { TGetAllProductCategoriesResponseDto } from '@pizza/contracts/domain/category';
import { toDto } from './mappers/category.mapper';

@Controller('categories')
class CategoryController {
  constructor(private categoryService: CategoryService) {}

  @Get()
  async getAllCategories(): Promise<TGetAllProductCategoriesResponseDto> {
    const categories = await this.categoryService.categories({});
    return toDto(categories);
  }
}

export { CategoryController };
