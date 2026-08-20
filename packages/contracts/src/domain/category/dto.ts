import z from "zod";

const CategorySchema = z.object({
  id: z.number().int(),
  name: z.string(),
  createdAt: z.date(),
});
type TCategory = z.infer<typeof CategorySchema>;

const GetAllProductCategoriesResponseSchema = z
  .array(CategorySchema)
  .nullable();
type TGetAllProductCategoriesResponseDto = z.infer<
  typeof GetAllProductCategoriesResponseSchema
>;

export type { TCategory, TGetAllProductCategoriesResponseDto };
export { CategorySchema, GetAllProductCategoriesResponseSchema };
