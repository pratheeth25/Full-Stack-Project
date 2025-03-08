import React from 'react';
import Button1 from './button1';

function Cards2({ obj }) {
  console.log(obj.img);

  return (
    <>
      <div className='flex relative mt-[2vh] mb-[7vh]'>
        <div
          className='w-[20vw] h-[55vh] ml-[2vw] mt-[2.5vh] bg-cover bg-center hover:w-[25vw] transition-all duration-300 ease-in-out'
          style={{ backgroundImage: `url(${obj.img})` }}
        >
          <h3 className='ml-[3vw] mt-[4vh] text-2xl text-[#13294b] font-bold'>{obj.name}</h3>
          <Button1 name={obj.name} />
        </div>
      </div>
    </>
  );
}

export default Cards2;
