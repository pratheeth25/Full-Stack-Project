import React, { useContext } from 'react'
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/auContext'
import api from '../api/post';

function UserPg() { 
  const { user } = useContext(AuthContext); 
  if (!user) 
    { return <div>No user logged in.</div>; } 
  console.log(user);
  console.log(user.data.trip)
  // const tripDe = async () => {
  //   try {
  //     console.log(user.data.trip)
  //     const response = await api.get('/user/getUser', {
  //       params: {
  //         id: user.data._id
  //       }
  //     });
  //     console.log(response.data.data);
  //   } catch (err) {
  //     setError(err);
  //     console.error('Error fetching user:', err);
  //   }
  // };
  
  // //tripDe();
  if (!user.data.trip.trips){
    return(
      <div className="min-h-screen h-[130vh] bg-gray-100 p-8"> 
   <h1 className="text-3xl font-bold text-center mb-6">Welcome, {user.data.userName}!</h1>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"> 
    <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center"> 
    <h2 className="text-xl font-semibold mb-4">Buy Trips</h2>
     <p className="mb-4">Discover and purchase exciting trips tailored to your preferences.</p>
      <Link to="/trips" className="bg-[#132947] text-white font-bold py-2 px-4 rounded-md shadow hover:bg-[#282f44] transition duration-300">Buy Trips</Link> 
      </div>
     <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center">
     <h2 className="text-xl font-semibold mb-4">Explore</h2>
      <p className="mb-4">Explore new destinations, activities, and travel ideas.</p>
       <Link to="/explore" className="bg-[#132947] text-white font-bold py-2 px-4 rounded-md shadow hover:bg-[#282f44] transition duration-300">Explore</Link> 
       </div>
       
         {/* <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center">
         <h2 className="text-xl font-semibold mb-4">Your Trips</h2> 
         <p className="mb-4">View and manage your booked trips.</p>
          <Link to="/your-trips" className="bg-[#132947] text-white font-bold py-2 px-4 rounded-md shadow hover:bg-[#282f44] transition duration-300">Your Trips</Link>
           </div> */}
            <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center"> 
              <h2 className="text-xl font-semibold mb-4">Support</h2>
               <p className="mb-4">Get help and support for any travel-related issues.</p>
                <Link to="/support" className="bg-[#132947] text-white font-bold py-2 px-4 rounded-md shadow hover:bg-[#282f44] transition duration-300">Support</Link>
  </div>
  </div>
  <div className='w-[32vw] h-[35vh] mt-[8vh] ml-[] bg-gray-100'>
    <div className='text-[3vw] text-[#132947] font-semibold'>
      Your Trips
    </div>
    <div className='bg-white rounded-lg shadow-lg mt-[3vh] mb-[2vh] text-[1.2vw] font-semibold'>
     <h2>No trips found</h2>
    </div>
    
  </div>
  </div> 
    );
  }
else{
  return ( 
   <div className="min-h-screen h-[130vh] bg-gray-100 p-8"> 
   <h1 className="text-3xl font-bold text-center mb-6">Welcome, {user.data.userName}!</h1>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"> 
    <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center"> 
    <h2 className="text-xl font-semibold mb-4">Buy Trips</h2>
     <p className="mb-4">Discover and purchase exciting trips tailored to your preferences.</p>
      <Link to="/trips" className="bg-[#132947] text-white font-bold py-2 px-4 rounded-md shadow hover:bg-[#282f44] transition duration-300">Buy Trips</Link> 
      </div>
     <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center">
     <h2 className="text-xl font-semibold mb-4">Explore</h2>
      <p className="mb-4">Explore new destinations, activities, and travel ideas.</p>
       <Link to="/explore" className="bg-[#132947] text-white font-bold py-2 px-4 rounded-md shadow hover:bg-[#282f44] transition duration-300">Explore</Link> 
       </div>
       
         {/* <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center">
         <h2 className="text-xl font-semibold mb-4">Your Trips</h2> 
         <p className="mb-4">View and manage your booked trips.</p>
          <Link to="/your-trips" className="bg-[#132947] text-white font-bold py-2 px-4 rounded-md shadow hover:bg-[#282f44] transition duration-300">Your Trips</Link>
           </div> */}
            <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center"> 
              <h2 className="text-xl font-semibold mb-4">Support</h2>
               <p className="mb-4">Get help and support for any travel-related issues.</p>
                <Link to="/support" className="bg-[#132947] text-white font-bold py-2 px-4 rounded-md shadow hover:bg-[#282f44] transition duration-300">Support</Link>
  </div>
  </div>
  <div className='w-[32vw] h-[35vh] mt-[8vh] ml-[] bg-gray-100'>
    <div className='text-[3vw] text-[#132947] font-semibold'>
      Your Trips
    </div>
    <div className='bg-white rounded-lg shadow-lg mt-[3vh] mb-[2vh]'>
      <img src={user.data.trip.trips.image} alt="image" className='w-[30vw] ml-[1vw] mt-[2vh] mr-[1vw]' />
      <h3 className='ml-[12vw] font-semibold text-[2.2vw]'>{user.data.trip.trips.name}</h3>
      <h3 className='ml-[2vw] text-[1.2vw]' >{user.data.trip.trips.state}</h3>
      <h3 className='ml-[2vw] text-[1.2vw]'>{(user.data.trip.date).substring(0,10)}</h3>
      <h3 className='ml-[2vw] text-[1.2vw] '>{user.data.trip.trips.days} Days</h3>
    </div>
    
  </div>
  </div> 
);
}
}
export default UserPg