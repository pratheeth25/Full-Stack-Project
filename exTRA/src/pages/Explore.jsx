import React from 'react'
import Cards2 from '../components/Cards2'
import ExploreCompo from '../components/ExploreCompo'
import MidCompo from '../components/midCompo'
function Explore() {
  return (
    <>
    <div className=' flex w-[98vw] h-[60vh] bg-[#f4f6ff] '>
       <div className='w-[40vw] h-[40vh] bg-[#f00] ml-[10vw] mt-[13vh]'>
      </div>
        
      <div className='mt-[18vh] ml-[4vw]'>
      <h1 className='font-bold text-[3vw]'>Explore! </h1>
      <h1 className='font-bold text-[3vw]'>The Best of INDIA </h1>
       </div>
    </div>
    <div className='flex w-[99vw] h-[70vh] bg-black'>
     <div className='w-[23vw] h-[40vh] bg-slate-300 mt-[14vh] ml-[2vw] bg-[url("./assets/narasimha.jpg")] bg-cover'>
      <h1 className='font-bold text-2xl pl-[2vw] pt-[3vh] text-[#327d]'>Heritage</h1>
     
     </div>
     <div className='w-[23vw] h-[40vh] bg-slate-300 mt-[14vh] ml-[2vw] bg-[url("./assets/chikmagaluru.jpg")] bg-cover'>
     <h1 className='font-bold text-2xl pl-[2vw] pt-[3vh] text-[#327d]'>Hillstations</h1>
     </div>
     <div className='w-[23vw] h-[40vh] bg-slate-300 mt-[14vh] ml-[2vw] bg-[url("./assets/beach.jpg")] bg-cover'>
     <h1 className='font-bold text-2xl pl-[2vw] pt-[3vh] text-[#327df0]'>Beach</h1>
     </div>
     <div className='w-[23vw] h-[40vh] bg-slate-300 mt-[14vh] ml-[2vw] mr-[2vw] bg-[url("./assets/kumbhalgarh.jpg")] bg-cover'>
     <h1 className='font-bold text-2xl pl-[2vw] pt-[3vh] text-[#327dff]'>Forts</h1>
     </div>
    </div>
  <ExploreCompo
  obj={{name:'Explore Heritage',img:"./assets/tajmahal.jpg"}}
  />
       
   {/* <MidCompo
   obj={{name:"heritage"}}
   /> */}
  <div className=' w-[99vw] h-[100vh] bg-[#f6f5ef]'>
    <h1 className='font-bold text-[3vw] py-[4vh] px-[3vw]'>Explore Hillstations</h1>
    <div className='flex py-[5vh] ml-[2vw]'>
    <Cards2
    obj={{name:'Chikmagaluru', img:"https://res.cloudinary.com/den2kvu2j/image/upload/v1735842373/d7zmvvifpfc9nr4y1fpo.jpg"}}/>
    <Cards2
    obj={{name:'Ooty', img:"https://res.cloudinary.com/den2kvu2j/image/upload/v1735865601/z3as0vcz8fm4euj0wihp.jpg"}}/>
    <Cards2
    obj={{name:'Shimla', img:"https://res.cloudinary.com/den2kvu2j/image/upload/v1735865039/hlwz7tywxath2amnemg2.jpg"}}/>
    <Cards2
    obj={{name:'Uttarakhand', img:"https://res.cloudinary.com/den2kvu2j/image/upload/v1735864663/ynxab5z9adzrzt6ebb3j.jpg"}}/>
    </div>
  </div>
    </>
    
  )
}

export default Explore