
import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'

export default function BuyerPage(){
  const router = useRouter()
  const { id } = router.query
  const [buyer,setBuyer] = useState<any>(null)
  useEffect(()=>{
    if(!id) return
    fetch('/api/buyers/'+id).then(r=>r.json()).then(j=>setBuyer(j.buyer))
  },[id])
  if(!buyer) return <div>Loading...</div>
  return (
    <div>
      <h2>{buyer.fullName}</h2>
      <div>Phone: {buyer.phone}</div>
      <div>City: {buyer.city}</div>
      <div>Notes: {buyer.notes}</div>
      <a href={'/buyers/'+id+'/edit'}>Edit</a>
    </div>
  )
}
