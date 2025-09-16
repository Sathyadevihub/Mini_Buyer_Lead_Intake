
import Link from 'next/link'

export default function Home(){
  return (
    <div>
      <h1>Buyer Leads App (Skeleton)</h1>
      <ul>
        <li><Link href="/buyers">Leads List</Link></li>
        <li><Link href="/buyers/new">Create Lead</Link></li>
      </ul>
      <p>Demo login: <code>demo@example.com</code></p>
    </div>
  )
}
