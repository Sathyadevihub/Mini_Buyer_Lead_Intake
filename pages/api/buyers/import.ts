
import type { NextApiRequest, NextApiResponse } from 'next'
import formidable from 'formidable'
import fs from 'fs'
import { parse } from 'csv-parse/sync'
import { prisma } from '../../../lib/prisma'
import { z } from 'zod'

export const config = { api: { bodyParser: false } }

const headers = ['fullName','email','phone','city','propertyType','bhk','purpose','budgetMin','budgetMax','timeline','source','notes','tags','status']

const rowSchema = z.object({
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

function parseForm(req: NextApiRequest){
  const form = formidable({ multiples: false })
  return new Promise((resolve,reject)=>{
    form.parse(req, (err, fields, files) => {
      if(err) return reject(err)
      resolve({ fields, files })
    })
  })
}

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  if(req.method !== 'POST') return res.status(405).end()
  const { fields, files } = await parseForm(req)
  // @ts-ignore
  const file = files.file
  if(!file) return res.status(400).json({ error: 'No file' })
  const content = fs.readFileSync(file.filepath, 'utf8')
  const records = parse(content, { columns: true, skip_empty_lines: true })
  if(records.length > 200) return res.status(400).json({ error: 'Max 200 rows' })
  const errors = []
  const valid = []
  for(let i=0;i<records.length;i++){
    const row = records[i]
    try{
      rowSchema.parse(row)
      valid.push(row)
    }catch(e){
      errors.push({ row: i+1, error: e.errors ? JSON.stringify(e.errors) : String(e) })
    }
  }
  // insert valid rows in transaction
  const owner = await prisma.user.findUnique({ where: { email: 'demo@example.com' }})
  const tx = []
  for(const r of valid){
    const data = {
      fullName: r.fullName,
      email: r.email || null,
      phone: r.phone,
      city: r.city,
      propertyType: r.propertyType,
      bhk: r.bhk || null,
      purpose: r.purpose,
      budgetMin: r.budgetMin ? parseInt(r.budgetMin) : null,
      budgetMax: r.budgetMax ? parseInt(r.budgetMax) : null,
      timeline: r.timeline,
      source: r.source,
      notes: r.notes || null,
      tags: r.tags ? r.tags.split(',').map(s=>s.trim()) : [],
      status: r.status || 'New',
      ownerId: owner.id
    }
    tx.push(prisma.buyer.create({ data }))
  }
  const inserted = await prisma.$transaction(tx)
  res.json({ errors, insertedCount: inserted.length })
}
