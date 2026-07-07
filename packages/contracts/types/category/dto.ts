import z from "zod";

const GetAllProductCategoriesResponseSchema = z
  .array(
    z.object({
      id: z.number(),
      name: z.string(),
    }),
  )
  .nullable();

type TGetAllProductCategoriesResponseDto = z.infer<
  typeof GetAllProductCategoriesResponseSchema
>;

export type { TGetAllProductCategoriesResponseDto };
