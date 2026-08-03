import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

const PIZZA_IMAGE = '/images/pizza-placeholder.png';
const DRINK_IMAGE = '/images/drink-placeholder.jpg';

async function main() {
  await prisma.product.deleteMany();

  const pizza = await prisma.category.upsert({
    where: { name: 'Пицца' },
    update: {},
    create: { name: 'Пицца' },
  });

  const drinks = await prisma.category.upsert({
    where: { name: 'Напитки' },
    update: {},
    create: { name: 'Напитки' },
  });

  await prisma.product.createMany({
    data: [
      {
        title: 'Маргарита',
        ingredients: ['tomato-sauce', 'mozzarella', 'basil'],
        price: 390,
        image: PIZZA_IMAGE,
        size: 'medium',
        dough: 'classic',
        categoryId: pizza.id,
      },
      {
        title: 'Пепперони',
        ingredients: ['tomato-sauce', 'mozzarella', 'pepperoni'],
        price: 450,
        image: PIZZA_IMAGE,
        size: 'medium',
        dough: 'thin',
        categoryId: pizza.id,
      },
      {
        title: '4 сыра',
        ingredients: ['mozzarella', 'parmesan', 'bacon'],
        price: 520,
        image: PIZZA_IMAGE,
        size: 'large',
        dough: 'classic',
        categoryId: pizza.id,
      },
      {
        title: 'Кола 0.5л',
        ingredients: [],
        price: 120,
        image: DRINK_IMAGE,
        size: 'small',
        dough: 'classic',
        categoryId: drinks.id,
      },
    ],
  });

  console.log(`Seeded categories: ${pizza.name}, ${drinks.name}`);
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
