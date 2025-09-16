
const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()
async function main(){
  const u = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: { email: 'demo@example.com', name: 'Demo User', role: 'admin' }
  })
  await prisma.buyer.create({
    data: {
      fullName: 'Test Buyer',
      email: 'buyer@example.com',
      phone: '9876543210',
      city: 'Chandigarh',
      propertyType: 'Apartment',
      bhk: '2',
      purpose: 'Buy',
      budgetMin: 2000000,
      budgetMax: 5000000,
      timeline: '0-3m',
      source: 'Website',
      notes: 'Interested in near park',
      tags: ['warm'],
      status: 'New',
      ownerId: u.id
    }
  })
  console.log('Seed completed')
}
main().catch(e=>{console.error(e); process.exit(1)}).finally(()=>process.exit())
