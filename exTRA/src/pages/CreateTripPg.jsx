import React, { useState } from 'react';
import api from '../api/post'

function CreateTrip() {
  const [trip, setTrip] = useState({
    name: '',
    state: '',
    city: '',
    image: null,
    price: '',
    days: '',
    description: ''
  });

  const handleChange = (e) => {
    const { id, value, files } = e.target;
    setTrip(prevTrip => ({
      ...prevTrip,
      [id]: files ? files[0] : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    for (const key in trip) {
      formData.append(key, trip[key]);
    }
    try {
      const res = await api.post('Trips/create-trip', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data) {
        alert('Trip created successfully!');
        setTrip({
          name: '',
          state: '',
          city: '',
          image: null,
          price: '',
          days: '',
          description: ''
        });
        document.getElementById("image").value = null; 
      } else {
        alert('Failed to create trip');
      }
    } catch (error) {
      console.error('Error creating trip:', error);
      alert('Failed to create trip');
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen overflow-hidden bg-gray-100">
      <video
        src="https://res.cloudinary.com/den2kvu2j/video/upload/v1735658282/b0lkpib6yxjuprntpu0j.mp4"
        autoPlay
        loop
        muted
        className="absolute z-10 w-auto min-w-full min-h-full max-w-none opacity-90"
      />
      <div className="relative z-20 w-full max-w-4xl bg-white bg-opacity-70 p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-center">Create a New Trip</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-700 font-bold mb-2">Name:</label>
            <input type="text" id="name" value={trip.name} onChange={handleChange} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="state" className="block text-gray-700 font-bold mb-2">State:</label>
              <input type="text" id="state" value={trip.state} onChange={handleChange} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            </div>
            <div>
              <label htmlFor="city" className="block text-gray-700 font-bold mb-2">City:</label>
              <input type="text" id="city" value={trip.city} onChange={handleChange} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
           <div className="mb-4">
            <label htmlFor="image" className="block text-gray-700 font-bold mb-2">Image:</label>
            <input type="file" id="image" onChange={handleChange} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
          </div> 
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="price" className="block text-gray-700 font-bold mb-2">Price:</label>
              <input type="number" id="price" value={trip.price} onChange={handleChange} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            </div>
            <div>
              <label htmlFor="days" className="block text-gray-700 font-bold mb-2">Days:</label>
              <input type="number" id="days" value={trip.days} onChange={handleChange} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            </div>
          </div>
          <div className="mb-6">
            <label htmlFor="description" className="block text-gray-700 font-bold mb-2">Description:</label>
            <textarea id="description" value={trip.description} onChange={handleChange} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required></textarea>
          </div>
          <button type="submit" className="w-full bg-[#13294b] text-white font-bold py-2 px-4 rounded-md hover:bg-[#282f44] transition duration-300">Create Trip</button>
        </form>
      </div>
    </div>
  );
}

export default CreateTrip;
