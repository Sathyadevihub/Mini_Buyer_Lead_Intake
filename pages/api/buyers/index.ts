
import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '../../../lib/prisma'
import { z } from 'zod'
import { getDemoUser } from '../../../lib/auth'

const buyerSchema = z.object({
  fullName: z.string().min(2).max(80),
  email: z.string().email().optional(),
  phone: z.string().min(10).max(15),
  city: z.string(),
  propertyType: z.string(),
  bhk: z.string().optional(),
  purpose: z.string(),
  budgetMin: z.string().optional(),
  budgetMax: z.string().optional(),
  timeline: z.string(),
  source: z.string(),
  notes: z.string().max(1000).optional(),
  tags: z.string().optional(),
  status: z.string().optional()
})

// Simple in-memory rate limiter (per IP)
const rateStore: Record<string, {count:number, ts:number}> = {}
function rateLimit(ip:string, limit=60){
  const now = Date.now()
  const rec = rateStore[ip] || {count:0, ts: now}
  if(now - rec.ts > 60000) { rec.count = 0; rec.ts = now }
  rec.count++
  rateStore[ip] = rec
  return rec.count <= limit
}

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  const user = await getDemoUser(req)
  if(!user) return res.status(401).json({ error: 'Unauthorized' })
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown'
  if(!rateLimit(String(ip), 120)) return res.status(429).json({ error: 'Rate limit exceeded' })

  if(req.method === 'GET'){
    // simple list with basic filters & basic full-text search
    const q = String(req.query.q || '')
    const page = Number(req.query.page || 1)
    const pageSize = 10
    const where = q ? {
      OR: [
        { fullName: { contains: q, mode: 'insensitive' } },
        { email: { contains: q, mode: 'insensitive' } },
        { notes: { contains: q, mode: 'insensitive' } }
      ]
    } : undefined
    const buyers = await prisma.buyer.findMany({
      where,
      orderBy: { updatedAt: 'desc' },
      skip: (page-1)*pageSize,
      take: pageSize
    })
    res.json({ buyers })
  } else if(req.method === 'POST'){
    // create
    const body = req.body
    try{
      const parsed = buyerSchema.parse(body)
      // demo owner lookup
      const owner = await prisma.user.findUnique({ where: { email: user.email }})
      const b = await prisma.buyer.create({
        data: {
          ...parsed,
          tags: parsed.tags ? parsed.tags.split(',').map(s=>s.trim()) : [],
          ownerId: owner.id
        }
      })
      // create history entry
      await prisma.buyerHistory.create({
        data: {
          buyerId: b.id,
          changedBy: owner.id,
          diff: parsed
        }
      })
      res.json({ buyer: b })
    }catch(e){
      res.status(400).json({ error: String(e) })
    }
  } else {
    res.status(405).end()
  }
}
