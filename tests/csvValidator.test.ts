
const { z } = require('zod')

const rowSchema = z.object({
  fullName: z.string().min(2).max(80),
  email: z.string().email().optional(),
  phone: z.string().min(10).max(15)
})

test('valid row passes validation', ()=>{
  const row = { fullName: 'A B', email: 'a@b.com', phone: '9876543210' }
  expect(()=>rowSchema.parse(row)).not.toThrow()
})

test('invalid phone fails', ()=>{
  const row = { fullName: 'A B', email: 'a@b.com', phone: '123' }
  expect(()=>rowSchema.parse(row)).toThrow()
})

test('empty name fails', ()=>{
  const row = { fullName: '', email: 'a@b.com', phone: '9876543210' }
  expect(()=>rowSchema.parse(row)).toThrow()
})
