import React from 'react'
import Button1 from './button1'
const places=[{name:'Tajmahal',img:"./assets/tajmahal.jpg"}]
function Cards({obj}) {
  return (
    <div className='flex relative mt-[2vh]'>
    <div className='w-[40vw] h-[48vh] bg-[url("./assets/tajmahal.jpg")] bg-cover ml-[8vw] mt-[2.5vh] rounded-[12px]'>
    <h3 className='ml-[3vw] mt-[4vh] text-2xl text-[#13294b] font-bold'>Taj Mahal</h3>
    <Button1
    name={'Tajmahal'}/>
    </div>
    <div className='w-[40vw] h-[48vh] bg-[url("./assets/himalaya.jpg")] bg-cover ml-[2vw] mt-[2.5vh] rounded-[12px]'>
    <h3 className='ml-[3vw] mt-[4vh] text-2xl text-[#13294b] font-bold'>Uttarakhand</h3>
    <Button1
    name={'Uttarakhand'}/>
    </div>
    <div className='relative w-[40vw] h-[48vh] bg-[url("./assets/yana.jpg")] bg-cover ml-[2vw] mt-[2.5vh] mr-[8vw] rounded-[12px]'>
    <h3 className='ml-[3vw] mt-[4vh] text-2xl text-[#13294b] font-bold'>Karnataka</h3>
    <Button1
    name={'Karnataka'}/>
    </div>
    </div>
  )
}

export default Cards