
import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '../../../../lib/prisma'
import { z } from 'zod'
import { getDemoUser } from '../../../../lib/auth'

const buyerSchema = z.object({
  fullName: z.string().min(2).max(80),
  email: z.string().email().optional(),
  phone: z.string().min(10).max(15),
  city: z.string(),
  propertyType: z.string(),
  bhk: z.string().optional(),
  purpose: z.string(),
  budgetMin: z.number().optional().nullable(),
  budgetMax: z.number().optional().nullable(),
  timeline: z.string(),
  source: z.string(),
  notes: z.string().max(1000).optional(),
  tags: z.array(z.string()).optional(),
  status: z.string().optional(),
  updatedAt: z.string().optional()
})

// Simple in-memory rate limiter (per IP, per minute)
const rateStore: Record<string, {count:number, ts:number}> = {}
function rateLimit(ip:string, limit=30){
  const now = Date.now()
  const rec = rateStore[ip] || {count:0, ts: now}
  if(now - rec.ts > 60000) { rec.count = 0; rec.ts = now }
  rec.count++
  rateStore[ip] = rec
  return rec.count <= limit
}

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  const id = req.query.id as string
  const user = await getDemoUser(req)
  if(!user) return res.status(401).json({ error: 'Unauthorized' })
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown'
  if(!rateLimit(String(ip), 60)) return res.status(429).json({ error: 'Rate limit exceeded' })

  if(req.method === 'GET'){
    const buyer = await prisma.buyer.findUnique({ where: { id }})
    if(!buyer) return res.status(404).json({ error: 'Not found' })
    return res.json({ buyer })
  } else if(req.method === 'PUT'){
    try{
      const parsed = buyerSchema.parse(req.body)
      const existing = await prisma.buyer.findUnique({ where: { id }})
      if(!existing) return res.status(404).json({ error: 'Not found' })
      // ownership: owner or admin can edit
      if(existing.ownerId !== user.id && user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' })
      // concurrency check
      if(parsed.updatedAt && new Date(parsed.updatedAt).getTime() !== new Date(existing.updatedAt).getTime()){
        return res.status(409).json({ error: 'Stale data: resource was updated by someone else' })
      }
      // perform update
      const updateData = { ...parsed, updatedAt: undefined }
      const updated = await prisma.buyer.update({ where:{ id }, data: updateData })
      // log history
      await prisma.buyerHistory.create({
        data: {
          buyerId: id,
          changedBy: user.id,
          diff: parsed
        }
      })
      return res.json({ buyer: updated })
    }catch(e){
      return res.status(400).json({ error: String(e) })
    }
  } else if(req.method === 'DELETE'){
    const existing = await prisma.buyer.findUnique({ where: { id }})
    if(!existing) return res.status(404).json({ error: 'Not found' })
    if(existing.ownerId !== user.id && user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' })
    await prisma.buyer.delete({ where: { id }})
    return res.json({ ok: true })
  } else res.status(405).end()
}
