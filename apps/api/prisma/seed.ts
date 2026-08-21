import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

const PIZZA_IMAGE = '/images/pizza-placeholder.png';
const DRINK_IMAGE = '/images/drink-placeholder.jpg';
const DESSERT_IMAGE = '/images/pizza-placeholder.png';
const INGREDIENT_IMAGE = '/images/pizza-placeholder.png';

const PIZZA_SIZES = ['small', 'medium', 'large'] as const;
const PIZZA_DOUGHS = ['thin', 'classic'] as const;

const SIZE_PRICE_DELTA: Record<(typeof PIZZA_SIZES)[number], number> = {
  small: 0,
  medium: 80,
  large: 160,
};

function pizzaVariants(basePrice: number) {
  return PIZZA_SIZES.flatMap((size) =>
    PIZZA_DOUGHS.map((dough) => ({
      size,
      dough,
      price: basePrice + SIZE_PRICE_DELTA[size],
      image: PIZZA_IMAGE,
    })),
  );
}

function drinkVariants(basePrice: number) {
  return [
    { volume: '0.33', price: basePrice, image: DRINK_IMAGE },
    { volume: '0.5', price: basePrice + 20, image: DRINK_IMAGE },
    { volume: '1.0', price: basePrice + 50, image: DRINK_IMAGE },
  ];
}

async function main() {
  await prisma.cartItem.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.product.deleteMany();
  await prisma.ingredient.deleteMany();

  const [pizza, drinks, desserts] = await Promise.all([
    prisma.category.upsert({
      where: { name: 'Пицца' },
      update: {},
      create: { name: 'Пицца' },
    }),
    prisma.category.upsert({
      where: { name: 'Напитки' },
      update: {},
      create: { name: 'Напитки' },
    }),
    prisma.category.upsert({
      where: { name: 'Десерты' },
      update: {},
      create: { name: 'Десерты' },
    }),
  ]);

  await prisma.ingredient.createMany({
    data: [
      { name: 'Моцарелла', price: 79, image: INGREDIENT_IMAGE },
      { name: 'Пепперони', price: 89, image: INGREDIENT_IMAGE },
      { name: 'Шампиньоны', price: 59, image: INGREDIENT_IMAGE },
      { name: 'Ветчина', price: 79, image: INGREDIENT_IMAGE },
      { name: 'Оливки', price: 59, image: INGREDIENT_IMAGE },
      { name: 'Сладкий перец', price: 59, image: INGREDIENT_IMAGE },
      { name: 'Бекон', price: 89, image: INGREDIENT_IMAGE },
      { name: 'Пармезан', price: 79, image: INGREDIENT_IMAGE },
      { name: 'Базилик', price: 39, image: INGREDIENT_IMAGE },
    ],
  });

  await prisma.product.create({
    data: {
      title: 'Маргарита',
      basePrice: 390,
      baseImage: PIZZA_IMAGE,
      ingredientDescription: 'Томатный соус, моцарелла, базилик',
      type: 'PIZZA',
      categoryId: pizza.id,
      productVariants: { create: pizzaVariants(390) },
    },
  });

  await prisma.product.create({
    data: {
      title: 'Пепперони',
      basePrice: 450,
      baseImage: PIZZA_IMAGE,
      ingredientDescription: 'Томатный соус, моцарелла, пепперони',
      type: 'PIZZA',
      categoryId: pizza.id,
      productVariants: { create: pizzaVariants(450) },
    },
  });

  await prisma.product.create({
    data: {
      title: '4 сыра',
      basePrice: 520,
      baseImage: PIZZA_IMAGE,
      ingredientDescription: 'Моцарелла, пармезан, чеддер, горгонзола',
      type: 'PIZZA',
      categoryId: pizza.id,
      productVariants: { create: pizzaVariants(520) },
    },
  });

  await prisma.product.create({
    data: {
      title: 'Кола',
      basePrice: 100,
      baseImage: DRINK_IMAGE,
      ingredientDescription: 'Газированный напиток',
      type: 'DRINK',
      categoryId: drinks.id,
      productVariants: { create: drinkVariants(100) },
    },
  });

  await prisma.product.create({
    data: {
      title: 'Чизкейк',
      basePrice: 220,
      baseImage: DESSERT_IMAGE,
      ingredientDescription: 'Сливочный сыр, печенье, ваниль',
      type: 'DESSERT',
      categoryId: desserts.id,
      productVariants: {
        create: [
          { price: 220, image: DESSERT_IMAGE },
          { size: 'large', price: 320, image: DESSERT_IMAGE },
        ],
      },
    },
  });

  console.log(
    `Seeded categories: ${pizza.name}, ${drinks.name}, ${desserts.name}`,
  );
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
