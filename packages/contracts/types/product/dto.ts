import z from "zod";

const GetAllProductsResponseSchema = z
  .array(
    z.object({
      id: z.number(),
      title: z.string(),
      price: z.number(),
      ingredients: z.array(z.string()),
    }),
  )
  .nullable();

type TGetAllProductsResponseDto = z.infer<typeof GetAllProductsResponseSchema>;

export type { TGetAllProductsResponseDto };
