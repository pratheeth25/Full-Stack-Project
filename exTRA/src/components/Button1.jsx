import React from 'react'
import { BrowserRouter, Link, useNavigate } from 'react-router-dom'

function Button1({name}) {
   const navigate = useNavigate(); 
    const onClick1 = () => {
       navigate(`/Explore/${name}`);
    }
  return (
    <button  onClick={onClick1} className='absolute w-[8vw] h-[5vh] bg-[#13294b] text-[#f4f6ef] bottom-0 mb-[3vh] rounded-[12px] text-xl ml-[3vw] font-semibold hover:bg-[#13293f]'>View Trips</button>
  )
}
  


export default Button1;