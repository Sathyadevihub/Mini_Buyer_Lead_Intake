
import { useState, useEffect } from 'react'

export default function BuyersPage(){
  const [q,setQ] = useState('')
  const [buyers,setBuyers] = useState([])
  const [statusOptions] = useState(['New','Qualified','Contacted','Visited','Negotiation','Converted','Dropped'])
  async function load(){
    const res = await fetch('/api/buyers?q='+encodeURIComponent(q))
    const j = await res.json()
    setBuyers(j.buyers || [])
  }
  useEffect(()=>{ load() },[])
  async function quickChange(id, status){
    await fetch('/api/buyers/'+id, { method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ status, updatedAt: buyers.find(b=>b.id===id)?.updatedAt }) })
    load()
  }
  return (
    <div>
      <h2>Leads</h2>
      <div style={{marginBottom:16}}>
        <label htmlFor="search">Search name/email/phone</label>
        <input id="search" aria-label="Search" placeholder='Search name/email/phone' value={q} onChange={e=>setQ(e.target.value)} />
        <button onClick={load}>Search</button>
        <a style={{marginLeft:12}} href={'/api/buyers/export?q='+encodeURIComponent(q)}>Export CSV</a>
      </div>
      <table className='table' aria-live="polite">
        <thead><tr><th>Name</th><th>Phone</th><th>City</th><th>Tags</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          {buyers.map(b=>(
            <tr key={b.id}>
              <td><a href={'/buyers/'+b.id}>{b.fullName}</a></td>
              <td>{b.phone}</td>
              <td>{b.city}</td>
              <td>{(b.tags||[]).join(', ')}</td>
              <td>
                {b.status}
                <select aria-label={'Change status for '+b.fullName} onChange={e=>quickChange(b.id, e.target.value)}>
                  <option value="">Change</option>
                  {statusOptions.map(s=><option key={s} value={s}>{s}</option>)}
                </select>
              </td>
              <td>
                <a href={'/buyers/'+b.id}>View</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Import CSV (max 200 rows)</h3>
      <form encType='multipart/form-data' method='post' action='/api/buyers/import'>
        <label htmlFor="file">CSV file</label>
        <input id="file" type='file' name='file' />
        <button type='submit'>Upload</button>
      </form>
    </div>
  )
}
