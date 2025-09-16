
import { useState } from 'react'
export default function NewBuyer(){
  const [form,setForm] = useState({ fullName:'', phone:'', city:'', propertyType:'Apartment', purpose:'Buy', tags:'' })
  const [suggests] = useState(['warm','hot','cold','follow-up'])
  async function submit(e){
    e.preventDefault()
    const res = await fetch('/api/buyers', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form) })
    if(res.ok) { alert('Created'); window.location.href='/buyers' }
    else { const j=await res.json(); alert('Error: '+j.error) }
  }
  return (
    <div>
      <h2>Create Lead</h2>
      <form onSubmit={submit} aria-label="Create lead form">
        <label htmlFor="fullName">Full name <span aria-hidden="true">*</span></label>
        <input id="fullName" aria-required="true" value={form.fullName} onChange={e=>setForm({...form, fullName:e.target.value})} />
        <label htmlFor="phone">Phone</label>
        <input id="phone" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} />
        <label htmlFor="city">City</label>
        <input id="city" value={form.city} onChange={e=>setForm({...form, city:e.target.value})} />
        <label htmlFor="propertyType">Property Type</label>
        <select id="propertyType" value={form.propertyType} onChange={e=>setForm({...form, propertyType:e.target.value})}>
          <option>Apartment</option><option>Villa</option><option>Plot</option><option>Office</option><option>Retail</option>
        </select>
        <label htmlFor="purpose">Purpose</label>
        <select id="purpose" value={form.purpose} onChange={e=>setForm({...form, purpose:e.target.value})}>
          <option>Buy</option><option>Rent</option>
        </select>

        <label htmlFor="tags">Tags (comma separated)</label>
        <input id="tags" value={form.tags} onChange={e=>setForm({...form, tags:e.target.value})} list="tag-suggestions" />
        <datalist id="tag-suggestions">
          {suggests.map(s=> <option key={s} value={s} />)}
        </datalist>

        <button type='submit'>Create</button>
      </form>
    </div>
  )
}
