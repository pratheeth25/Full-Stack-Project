import React from 'react';
import { Link } from 'react-router-dom';

function AdminPg() {
  return (
    <div className="h-screen flex items-center justify-center overflow-hidden relative">
      <video
        src="https://res.cloudinary.com/den2kvu2j/video/upload/v1735658282/b0lkpib6yxjuprntpu0j.mp4"
        autoPlay
        loop
        muted
        className="absolute z-10 w-auto min-w-full min-h-full max-w-none opacity-90"
      />
      <div className="relative z-20 w-full max-w-7xl p-6">
        <div className="w-full md:flex">
          <div className="w-full md:w-1/4 bg-transparent p-6">
            <h2 className="text-white text-3xl font-bold mb-6">Admin Panel</h2>
            <ul className="text-white text-lg">
              <li className="mb-4 hover:underline">
                <Link to="/admin/createTrip">Create Trip</Link>
              </li>
              <li className="mb-4 hover:underline">
                <Link to="/admin/create-explore">Create Explore Page</Link>
              </li>
            </ul>
          </div>
          <div className="w-full h-[90vh] md:w-3/4 p-6 grid grid-cols-1 md:grid-cols-2 gap-8 justify-center items-center">
            <div className="bg-white w-[28vw] h-[28vh] rounded-lg shadow-lg p-6 flex flex-col items-center">
              <h2 className="text-2xl font-semibold mb-4">Create Trips</h2>
              <p className="mb-4">Plan and add new trips to the platform.</p>
              <Link to="/admin/createTrip" className="bg-[#132947] text-white font-bold py-2 px-4 rounded-md shadow hover:bg-[#282f44] transition duration-300">
                Create Trip
              </Link>
            </div>
            <div className="bg-white w-[28vw] h-[28vh]  rounded-lg shadow-lg p-6 flex flex-col items-center">
              <h2 className="text-2xl font-semibold mb-4">Create Explore Pages</h2>
              <p className="mb-4">Add new destinations and activities for users to explore.</p>
              <Link to="/admin/createExplore" className="bg-[#132947] text-white font-bold py-2 px-4 rounded-md shadow hover:bg-[#282f44] transition duration-300">
                Create Explore Page
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminPg;
