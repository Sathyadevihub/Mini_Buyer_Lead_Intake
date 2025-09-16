
import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '../../../lib/prisma'

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  const q = String(req.query.q || '')
  const where = q ? {
    OR: [
      { fullName: { contains: q, mode: 'insensitive' } },
      { email: { contains: q, mode: 'insensitive' } },
      { notes: { contains: q, mode: 'insensitive' } }
    ]
  } : undefined
  const buyers = await prisma.buyer.findMany({ where, orderBy: { updatedAt: 'desc' }})
  const headers = ['fullName','email','phone','city','propertyType','bhk','purpose','budgetMin','budgetMax','timeline','source','notes','tags','status']
  const rows = buyers.map(b => headers.map(h=> {
    const v = (b as any)[h]
    if(Array.isArray(v)) return v.join(',')
    return v ?? ''
  }).join(','))
  res.setHeader('Content-Type', 'text/csv')
  res.setHeader('Content-Disposition', 'attachment; filename="buyers.csv"')
  res.send(headers.join(',') + '\n' + rows.join('\n'))
}
