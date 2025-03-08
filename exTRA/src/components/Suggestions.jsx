import React from 'react'
import Button1 from './button1'
import Cards from './cards'
function Suggestions() {
  return (
    <>
     <div className='bg-[#f4f6ef]'>
        <div className='mt-20 ml-20vw'> 
            <h3 className='text-4xl ml-[8vw] py-[3vh] tracking-tight capitalize font-semibold'>famous places to visit </h3>
        </div>
        <div className='flex'>
           
              <div className='relative w-[55vw] h-[50vh] bg-bg2 bg-cover ml-[8vw] mt-[2.5vh] rounded-[12px] '>
                <h3 className='ml-[3vw] mt-[4vh] text-2xl text-[#13294b] font-bold'>Chikmagaluru</h3>
                <Button1
                name={'Chikmagaluru'}/>
              </div>
              <div className='relative w-[55vw] h-[50vh] bg-[url("./assets/waterfall.jpg")] bg-cover ml-[3vw] mt-[2.5vh] mr-[8vw] rounded-[12px]'>
              <h3 className='ml-[3vw] mt-[4vh] text-2xl text-[#13294b] font-bold'>Mangaluru</h3>
              <Button1
              name={'Mangaluru'}/>
              </div>
        </div>
        <Cards
        obj={{name:'Explore Heritage',img:"./assets/kumbhalgarh.jpg"}}
        />
        <div className='flex relative mt-[2vh]'>
    <div className='w-[40vw] h-[48vh] bg-[url(https://res.cloudinary.com/den2kvu2j/image/upload/v1735840647/sdvpiluobrq939aptihm.jpg)] bg-cover ml-[8vw] mt-[2.5vh] rounded-[12px]'>
    <h3 className='ml-[3vw] mt-[4vh] text-2xl text-[#13294b] font-bold'>Hampi</h3>
    <Button1
    name={'Hampi'}/>
    </div>
    <div className='w-[40vw] h-[48vh] bg-[url(https://res.cloudinary.com/den2kvu2j/image/upload/v1735841047/tgzmvp7030xlbinke2wn.jpg)] bg-cover ml-[2vw] mt-[2.5vh] rounded-[12px]'>
    <h3 className='ml-[3vw] mt-[4vh] text-2xl text-[#13294b] font-bold'>Shimla</h3>
    <Button1
    name={'Shimla'}/>
    </div>
    <div className='relative w-[40vw] h-[48vh] bg-[url(https://res.cloudinary.com/den2kvu2j/image/upload/v1735841044/quhgyngjs2gfbljff1yz.jpg)] bg-cover ml-[2vw] mt-[2.5vh] mr-[8vw] rounded-[12px]'>
    <h3 className='ml-[3vw] mt-[4vh] text-2xl text-[#13294b] font-bold'>Kashmir</h3>
    <Button1
    name={'Kashmir'}/>
    </div>
    </div>
        
     </div>
    
    </>
   
  )
}

export default Suggestions