import React from 'react'

const rec=[{place:'abc',img:""},{place:'bcd',img:""},{place:'cde',img:""}]
function Recommendation() {
  return (
    <div className='flex justify-between item-center bg-red'>
      <div className='w-400 h-600 flex bg-zinc-900/50 px-2'>
         {rec.map((items,idx)=>(
          <div className='w-400 h-600 bg-zinc-900/50 px-5 gap-10'> {items.place}
          <img  src={items.img}></img>
          </div>
         ))}
      </div>
    </div>
  )
}

export default Recommendation