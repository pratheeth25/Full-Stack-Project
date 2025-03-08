import React, { useState } from 'react';
import api from '../api/post';

function CreateExplore() {
  const [explore, setExplore] = useState({
    name: '',
    description1: '',
    image1: null,
    description2: '',
    description3: '',
    image2: null,
    description4: '',
    image3: null,
    image4: null,
    state: '',
    city: '',
    nearestAirport: '',
    nearestRailwayStation: ''
  });

  const handleChange = (e) => {
    const { id, value, files } = e.target;
    setExplore(prevExplore => ({
      ...prevExplore,
      [id]: files ? files[0] : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    for (const key in explore) {
      formData.append(key, explore[key]);
    }
    try {
      const res = await api.post('Explore/create-explore', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data) {
        alert('Explore page created successfully!');
        setExplore({
          name: '',
          description1: '',
          image1: null,
          description2: '',
          description3: '',
          image2: null,
          description4: '',
          image3: null,
          image4: null,
          state: '',
          city: '',
          nearestAirport: '',
          nearestRailwayStation: ''
        });
        document.getElementById("image1").value = null; // Reset file inputs
        document.getElementById("image2").value = null;
        document.getElementById("image3").value = null;
        document.getElementById("image4").value = null;
      } else {
        alert('Failed to create explore page');
      }
    } catch (error) {
      console.error('Error creating explore page:', error);
      alert('Failed to create explore page');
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
        <h2 className="text-2xl font-bold mb-6 text-center">Create a New Explore Page</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-700 font-bold mb-2">Name:</label>
            <input type="text" id="name" value={explore.name} onChange={handleChange} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
          </div>
          <div className="mb-4">
            <label htmlFor="description1" className="block text-gray-700 font-bold mb-2">Description 1:</label>
            <textarea id="description1" value={explore.description1} onChange={handleChange} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required></textarea>
          </div>
          <div className="mb-4">
            <label htmlFor="image1" className="block text-gray-700 font-bold mb-2">Image 1:</label>
            <input type="file" id="image1" onChange={handleChange} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
          </div>
          <div className="mb-4">
            <label htmlFor="description2" className="block text-gray-700 font-bold mb-2">Description 2:</label>
            <textarea id="description2" value={explore.description2} onChange={handleChange} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required></textarea>
          </div>
          <div className="mb-4">
            <label htmlFor="description3" className="block text-gray-700 font-bold mb-2">Description 3:</label>
            <textarea id="description3" value={explore.description3} onChange={handleChange} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required></textarea>
          </div>
          <div className="mb-4">
            <label htmlFor="image2" className="block text-gray-700 font-bold mb-2">Image 2:</label>
            <input type="file" id="image2" onChange={handleChange} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
          </div>
          <div className="mb-4">
            <label htmlFor="description4" className="block text-gray-700 font-bold mb-2">Description 4:</label>
            <textarea id="description4" value={explore.description4} onChange={handleChange} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required></textarea>
          </div>
          <div className="mb-4">
            <label htmlFor="image3" className="block text-gray-700 font-bold mb-2">Image 3:</label>
            <input type="file" id="image3" onChange={handleChange} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
          </div>
          <div className="mb-4">
            <label htmlFor="image4" className="block text-gray-700 font-bold mb-2">Image 4:</label>
            <input type="file" id="image4" onChange={handleChange} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
          </div>
          <div className="mb-4">
            <label htmlFor="state" className="block text-gray-700 font-bold mb-2">State:</label>
            <input type="text" id="state" value={explore.state} onChange={handleChange} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
          </div>
          <div className="mb-4">
            <label htmlFor="city" className="block text-gray-700 font-bold mb-2">City:</label>
            <input type="text" id="city" value={explore.city} onChange={handleChange} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div className="mb-4">
            <label htmlFor="nearestAirport" className="block text-gray-700 font-bold mb-2">Nearest Airport:</label>
            <input type="text" id="nearestAirport" value={explore.nearestAirport} onChange={handleChange} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
          </div>
          <div className="mb-6">
            <label htmlFor="nearestRailwayStation" className="block text-gray-700 font-bold mb-2">Nearest Railway Station:</label>
            <input type="text" id="nearestRailwayStation" value={explore.nearestRailwayStation} onChange={handleChange} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
          </div>
          <button type="submit" className="w-full bg-[#132947] text-white font-bold py-2 px-4 rounded-md hover:bg-[#282f44] transition duration-300">Create Explore Page</button>
        </form>
      </div>
    </div>
  );
}

export default CreateExplore;
