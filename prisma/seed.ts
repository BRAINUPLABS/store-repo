import { PrismaClient } from '@prisma/client';
const db = new PrismaClient();
async function main() {
  for (const p of [
    {sku:'SAMPLE-001',slug:'sample-discovery-kit',name:'Sample Discovery Kit',description:'A sample hands-on learning kit for curious minds.',pricePaise:89900,stockQuantity:12,image:'/sample.svg'},
    {sku:'SAMPLE-002',slug:'sample-activity-cards',name:'Sample Activity Cards',description:'A sample set of playful activities to explore together.',pricePaise:49900,stockQuantity:8,image:'/sample.svg'},
    {sku:'SAMPLE-003',slug:'sample-maker-box',name:'Sample Maker Box',description:'A sample creative building experience.',pricePaise:129900,stockQuantity:0,image:'/sample.svg'}
  ]) await db.product.upsert({where:{sku:p.sku},update:p,create:p});
}
main().finally(() => db.$disconnect());
