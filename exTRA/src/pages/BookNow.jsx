import React, { useState,useContext } from 'react';
import { useLocation,useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/auContext'
import api from '../api/post'

function BookNow() {
  const location = useLocation();
  const { user } = useContext(AuthContext);
  console.log(user.data._id)
  const { trip } = location.state;
  console.log(trip._id)
  const [startDate, setStartDate] = useState('');
  const navigate=useNavigate()
  const {dispatch} = useContext(AuthContext)
  const handleSubmit= async(e)=>{
    e.preventDefault();
    const tripd={
      trips:trip,
      date:startDate
    }
   // dispatch({type:'UPDATE_START'})
    try{
      const res=await api.put('user/updateUser',{
        params:{
          id:user.data._id},
          data:tripd}
      )
      if(res.data){
        alert("Trip booked successfully");
        console.log(res.data)
        dispatch({type:"UPDATE_SUCCESS", payload:res.data})
        navigate("/user")
      }
      else {
        alert("Failed to book")
      }
    }
    catch(err){
      alert("Failed to book the trip")
      console.log("Error booking the trip",err)
      dispatch({type:"UPDATE_FAILURE", payload:err.message})
    }

  }

  return (
    <div className="relative flex items-center justify-center min-h-screen overflow-hidden bg-gray-100">
      <video
        src="https://res.cloudinary.com/den2kvu2j/video/upload/v1735658282/b0lkpib6yxjuprntpu0j.mp4"
        autoPlay
        loop
        muted
        className="absolute z-10 w-auto min-w-full min-h-full max-w-none opacity-90"
      />
      <div className="relative z-20 w-full max-w-4xl bg-white bg-opacity-30 p-8 rounded-lg shadow-lg text-center">
        <h2 className="text-3xl font-bold mb-4 text-[#13294b]">Book Your Adventure</h2>
        <div className='flex'>
          <div className='w-[25vw] h-[35vh] '>
            <img src={trip.image} alt={trip.name} className="w-full h-[35vh] object-cover rounded-md mt-4"/>
          </div>
          <div className="text-black space-y-4 ml-[6vw] mt-[4vh]">
            <h3 className="text-2xl font-semibold text-[#282f44]">{trip.name}</h3>
            <p className="text-xl">{trip.state}</p>
            <p className="text-xl">{trip.days} days</p>
            <p className="text-xl">₹{trip.price}</p>
            
            <div className="mt-4 flex">
              <label htmlFor="startDate" className="block text-lg font-semibold text-[#282f44] mb-2">Start Date:</label>
              <input
                type="date"
                id="startDate"
                className="w-full h-[7.2vh] px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#132947]"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
          
            </div>
            
            <button className="mt-6 bg-[#13294b] text-white px-6 py-2 rounded-md hover:bg-[#282f44] transition duration-300" onClick={handleSubmit}>
              Confirm Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookNow;
