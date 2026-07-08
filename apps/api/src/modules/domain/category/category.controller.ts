import { Controller, Get } from '@nestjs/common';
import { CategoryService } from './category.service';
import { TGetAllProductCategoriesResponseDto } from '@pizza/contracts/types/category';
import { CategoryMapper } from './category.mapper';

@Controller('categories')
class CategoryController extends CategoryMapper {
  constructor(private categoryService: CategoryService) {
    super();
  }

  @Get()
  async getAllCategories(): Promise<TGetAllProductCategoriesResponseDto> {
    const categories = await this.categoryService.categories({});
    return this.toDto(categories);
  }
}

export { CategoryController };
