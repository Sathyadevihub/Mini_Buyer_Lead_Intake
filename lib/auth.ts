
import { prisma } from './prisma'

// For this demo we use a simple function to resolve the demo user.
// In production, replace with proper auth middleware (JWT, NextAuth, etc).
export async function getDemoUser(req:any){
  // try cookie header
  const cookie = req.headers?.cookie || ''
  const match = cookie.split(';').map(s=>s.trim()).find(s=>s.startsWith('demo_user='))
  const email = match ? match.split('=')[1] : 'demo@example.com'
  const user = await prisma.user.findUnique({ where: { email }})
  return user
}
