import React, { useState } from 'react'
import api from '../api/post'
import { AuthContext } from '../context/auContext'
import { Link, useNavigate } from 'react-router-dom'

function Register() {
 const [credentials,setCredentials]=useState({
    userName:undefined,
    email:undefined,
    password:undefined,
    role:"user",
   //  profilePic:"https://res.cloudinary.com/den2kvu2j/image/upload/v1735145113/xlatldojobr3wyyhi5y9.png",
 })
 const handleChange = e => {
    setCredentials(prev => ({ ...prev, [e.target.id]: e.target.value }))
 }
 const handleClick= async e=>{
    e.preventDefault()
      try{
         const resp= await api.post('authen/register',credentials)
         if(!resp) alert("failed to create user")
          console.log(resp.data)
    
      }
      catch(err){
        console.log(resp.data,"failed to create user")
      }
 }
  return (
   <div className='flex w-[70vw] h-[65vh] bg-white ml-[15vw] mt-[8vh] mb-[8vh] rounded-lg shadow-xl'>
     <div className='h-full w-[25vw] bg-cover bg-center rounded-l-lg' style={{ backgroundImage: 'url("https://res.cloudinary.com/den2kvu2j/image/upload/v1735193721/umelywmxhqdemicdrqah.jpg")' }}>
      </div> <div className='h-full w-[45vw] bg-white p-8 rounded-r-lg flex flex-col justify-center'>
         <h1 className='text-3xl font-bold text-[#13294b] mb-6 text-center'>Sign in to exTraventure</h1>
          <form className='space-y-6' onSubmit={handleClick}> 
            <div> 
              <label htmlFor='userName' className='block text-sm font-medium text-gray-700'>UserName:</label> 
              <input type='text' id='userName' placeholder='UserName' className='mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500' onChange={handleChange} required /> 
              </div> 
              <div> 
                <label htmlFor='email' className='block text-sm font-medium text-gray-700'>Email:</label> 
                <input type='email' id='email' placeholder='Email' className='mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500' onChange={handleChange} required /> </div>
                 <div>
                   <label htmlFor='password' className='block text-sm font-medium text-gray-700'>Password:</label> 
                   <input type='password' id='password' placeholder='Password' className='mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500' onChange={handleChange} required />
                    </div>
                     {/* <div> 
                      <label htmlFor='profilePic' className='block text-sm font-medium text-gray-700'>Upload Profile Picture:</label>
                       <input type='file' id='profilePic' accept='image/*' className='mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500' onChange={handleChange} />
                        </div>  */}
                        <button type='submit' className='w-full bg-[#13294b] text-white font-bold py-2 px-4 rounded-md shadow hover:bg-[#282f44]'>Register</button>
                         </form> 
                         <p className='mt-4 text-center text-gray-600'>Already registered? <Link to='/Login' className='text-blue-500 underline'>Sign in</Link>
                         </p>
                          </div>
                           </div>
  )
}

export default Register