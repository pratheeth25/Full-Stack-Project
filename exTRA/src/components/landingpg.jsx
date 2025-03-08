import React from 'react'
import Navbar from './Navbar'
import { RiSearch2Fill } from "react-icons/ri";
import Searchbar from './searchbar';
function Landingpg() {
  return (
    <div className="bg-bg1 bg-cover w-full h-[100vh] mt-0 py-0 ">
        <div className='textbox px-[5vw] py-40'>
          <div>
            <div > 
                <h1 className='text-5xl tracking-tight font-bold '>Welcome!</h1>
                </div>
            <div > 
                <h1 className='text-5xl tracking-tight font-bold'>one stop solution </h1>
                </div>
            <div > 
                <h1 className='text-5xl tracking-tight capitalize font-bold'>to all your travel problems</h1>
                </div>
                </div>
        
        <div className='flex border-[2px] border-[#000000] bg-[#13294b] w-40 h-10 mt-[8vh] rounded-full justify-center'>
          <h2 className='text-2xl font-semibold text-[#f4f6ef]'>Explore!</h2>
        </div>
        <div>
          {/* <Searchbar/> */}
        </div>
        </div>
      </div>
  )
}

export default Landingpg