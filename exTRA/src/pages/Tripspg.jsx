import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/post';

function Tripspg() {
  const [trips, setTrips] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const response = await api.get('/Trips/', {
          params: {
            page: 0
          }
        });
        setTrips(response.data.data);
        console.log(response.data.data);
      } catch (err) {
        setError(err);
        console.error('Error fetching trips:', err);
      }
    };

    fetchTrips();
  }, []);

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  const handleBookNow = (trip) => {
    navigate('/trips/book-now', { state: { trip } });
  };

  return (
    <>
      <div className="relative w-full h-[70vh] bg-cover bg-center" style={{ backgroundImage: 'url(https://res.cloudinary.com/den2kvu2j/image/upload/v1735837658/snceozrjnjmuordjb8zr.jpg)' }}>
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center">
          <h1 className="text-5xl font-bold mb-4">Plan Your Adventure</h1>
          <p className="text-2xl">Discover and book amazing trips to your favorite destinations</p>
        </div>
      </div>
      <div className="container mx-auto py-10">
        <h2 className="text-4xl font-bold text-center mb-8 text-[#132947]">Our Top Trips</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 ml-[2vw] mr-[2vw]">
          {trips.map(trip => (
            <div key={trip._id} className="bg-white shadow-lg rounded-lg overflow-hidden">
              <img src={trip.image} alt={trip.name} className="w-full h-[40vh] object-cover"/>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{trip.name}</h3>
                <p className="text-gray-700 mb-4">{trip.state}</p>
                <p className="text-gray-700 mb-4">{trip.days} days - ₹{trip.price}</p>
                <button
                  className="bg-[#132947] text-white px-4 py-2 rounded-md hover:bg-[#282f44] transition duration-300"
                  onClick={() => handleBookNow(trip)}
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Tripspg;
