import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const pizza = await prisma.category.upsert({
    where: { name: 'Пицца' },
    update: {},
    create: {
      name: 'Пицца',
      products: {
        create: [
          {
            title: 'Маргарита',
            ingredients: ['Томатный соус', 'моцарелла', 'базилик'],
            price: 390,
          },
          {
            title: 'Пепперони',
            ingredients: ['Томатный соус', 'моцарелла', 'пепперони'],
            price: 450,
          },
          {
            title: '4 сыра',
            ingredients: ['Моцарелла', 'горгонзола', 'пармезан', 'чеддер'],
            price: 520,
          },
        ],
      },
    },
  });

  const drinks = await prisma.category.upsert({
    where: { name: 'Напитки' },
    update: {},
    create: {
      name: 'Напитки',
      products: {
        create: [
          {
            title: 'Кола 0.5л',
            price: 120,
          },
        ],
      },
    },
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
