import React from 'react'
import Cards2 from './Cards2'
function ExploreCompo({obj}) {
  return (
    <>
    <div className={`w-full h-[100vh] bg-[url(${'"'+obj.img+'"'})] bg-cover`}>
    <div className='mt-[2vh]'>
      <h1 className='mt-[5vh] py-[5vh] ml-[5vw] text-4xl text-[#fff]'> {obj.name}</h1>
    </div>
    <div className='flex ml-[4vw] mt-[6vh]'>
    <Cards2
        obj={{name:'Tajmahal', img:"https://res.cloudinary.com/den2kvu2j/image/upload/v1735839730/nrhosfcqmreac9hkt0jw.jpg"}}
        />
        <Cards2
        obj={{name:'Hampi', img:"https://res.cloudinary.com/den2kvu2j/image/upload/v1735840647/sdvpiluobrq939aptihm.jpg"}}
        />
        <Cards2       
        obj={{name:'Gujarat', img:"https://res.cloudinary.com/den2kvu2j/image/upload/v1735866021/rvsvpwoqrgsgllsmdyzq.jpg"}}
        />
         <Cards2
        obj={{name:'Uttarakhand', img:"https://res.cloudinary.com/den2kvu2j/image/upload/v1735864668/zmaaoay6hqty9ku7m4vm.jpg"}}
        />
       
    </div>
    </div>
    
    </>
  )
}

export default ExploreCompo