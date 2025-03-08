import React, { useState } from 'react'


function Searchbar() {
  const [data,setData]=useState('Search Here');
  return (
    <div className=' flex mt-[4vh] '>
         <input value={data} onChange={(e)=>{
          setData(e.target.value)
         }} className='bg-transparent w-[30vw] h-[5vh] rounded-[14px] value-"name" border-[#f4f6ef] border-[2px]'>
         </input>
        
        </div>
  )
}

export default Searchbar