
import { NextApiRequest, NextApiResponse } from 'next'
import cookie from 'cookie'

export default function handler(req: NextApiRequest, res: NextApiResponse){
  // Simple demo login setting a cookie with demo user email
  res.setHeader('Set-Cookie', cookie.serialize('demo_user', 'demo@example.com', {
    httpOnly: true,
    path: '/'
  }))
  res.status(200).json({ ok: true, email: 'demo@example.com' })
}
