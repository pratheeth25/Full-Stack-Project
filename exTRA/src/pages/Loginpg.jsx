import React, { useState ,useContext} from 'react'
import api from '../api/post'
import { data } from 'autoprefixer'
import { AuthContext } from '../context/auContext'
import { Link, useNavigate } from 'react-router-dom'

function Loginpg() {

  const [credentials,setCredentials]=useState(
    {
      email:undefined,
      password:undefined,
    }
  )
  const {dispatch} = useContext(AuthContext)
  const navigate = useNavigate()

  const handleChange = e => {
    setCredentials(prev => ({ ...prev, [e.target.id]: e.target.value }))
 }

 const handleClick = async e => {
  e.preventDefault()
  dispatch({type:'LOGIN_START'})
  try{
     const res= await api.post('authen/login',credentials)
     if(!res) alert(res.data)
      console.log(res.data)
     dispatch({type:"LOGIN_SUCCESS", payload:res.data})
     if(res.data.role==='user'){
      navigate('/User')
     }
     else{
      navigate('/admin')
     }
    

  }
  catch(err){
    console.log("failed to login",err)
    dispatch({type:"LOGIN_FAILURE", payload:err.message})
  }


 }
  return (
    <div className='flex w-[70vw] h-[65vh] bg-gradient-to-r from-green-300 via-blue-500 to-purple-600 ml-[15vw] mt-[8vh] mb-[8vh] rounded-lg shadow-xl'> 
    <div className='h-full w-[25vw] bg-cover bg-center rounded-l-lg' style={{ backgroundImage: 'url("https://res.cloudinary.com/den2kvu2j/image/upload/v1735193721/umelywmxhqdemicdrqah.jpg")' }}> 
    </div>
     <div className='h-full w-[45vw] bg-white p-8 rounded-r-lg flex flex-col justify-center'> 
      <h1 className='text-3xl font-bold text-[#13294b] mb-6 text-center'>Sign in to exTraventure</h1> 
      <form className='space-y-6' onSubmit={handleClick}> 
        <div> 
          <label htmlFor='email' className='block text-sm font-medium text-gray-700'>Email:</label> 
          <input type='email' id='email' placeholder='Email' className='mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500' onChange={handleChange} required /> </div>
           <div>
             <label htmlFor='password' className='block text-sm font-medium text-gray-700'>Password:</label>
              <input type='password' id='password' placeholder='Password' className='mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500' onChange={handleChange} required /> 
              </div>
               <button type='submit' className='w-full bg-[#13294b] text-white font-bold py-2 px-4 rounded-md shadow hover:bg-[#13295d]'>Login</button> 
               </form>
                <p className='mt-4 text-center text-gray-600'>Don't have an account? <Link to='/Register' className='text-[#13295d] underline'>Create</Link></p> 
                </div>
                 </div>
  )
}

export default Loginpg