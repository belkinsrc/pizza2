import 'dotenv/config';
import { prisma } from '../lib/prisma';

async function main() {
  const count = await prisma.product.count();
  console.log(`✅ Connected (${count} products in database)`);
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
