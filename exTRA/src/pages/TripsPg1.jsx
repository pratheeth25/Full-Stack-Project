import { React, useState, useEffect } from 'react';
import api from '../api/post';
import { useParams } from 'react-router-dom';

function TripsPg1() {
  const { id } = useParams();
  const [explore, setExplore] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchExplore = async () => {
      try {
        const response = await api.get(`/Explore/${id}`);
        setExplore(response.data.data);
      } catch (err) {
        setError(err);
        console.error('Error fetching explore object:', err);
      }
    };

    fetchExplore();
  }, [id]);

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (!explore) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <div className='w-[98.8vw] h-[30vh] bg-[#f9f9f6]'>
        <h1 className='text-[4vw] font-bold text-[#13296e] ml-[6vw] mt-[3vh] py-[5vh]'>{explore.name}</h1>
        <p className='ml-[6vw] mr-[3vw] font-semibold'>{explore.description1}</p>
      </div>
      <div className='flex w-[70vw]'>
        <div>
          <div className='w-[57vw] h-[64vh] bg-center-bottom bg-cover bg-no-repeat ml-[6vw] mt-[5vh] rounded-xl' style={{ backgroundImage: `url(${explore.image1})` }}></div>
          <h1 className='text-[2.5vw] font-semibold ml-[6vw] py-[4vh]'>About {id}</h1>
          <p className='ml-[6vw]'>{explore.description2}</p>
          {/* <h3 className='ml-[6vw] pt-[4vh] font-semibold text-[2vw]'>Experience the monument of love</h3> */}
          <div className='w-[57vw] h-[64vh] bg-center-bottom bg-cover bg-no-repeat ml-[6vw] mt-[5vh] rounded-xl' style={{ backgroundImage: `url(${explore.details1.image2})` }}></div>
          <p className='ml-[6vw] mt-[2vh]'>{explore.details1.description3}</p>
          {/* <h3 className='ml-[6vw] pt-[4vh] font-semibold text-[2vw]'>Experience the monument of love</h3> */}
          <div className='w-[57vw] h-[64vh] bg-center-bottom bg-cover bg-no-repeat ml-[6vw] mt-[5vh] rounded-xl' style={{ backgroundImage: `url(${explore.details2.image3})` }}></div>
          <p className='ml-[6vw] mb-[4vh]'>{explore.details2.description4}</p>
        </div>
        <div>
          <div className='w-[28vw] h-[35vh] bg--center-bottom bg-cover bg-no-repeat  ml-[3vw] mt-[5vh]' style={{ backgroundImage: `url(${explore.image4})` }}></div>
          {/* <div className='w-[28vw] h-[35vh] bg-black ml-[3vw] mt-[5vh]'></div> */}
          <div className='text-black w-[28vw] h-[50vh] bg-[#f9f9f6] ml-[3vw] mt-[10vh]'>
            <h4 className='text-[#13296e] text-[2vw] font-bold py-[2vh] ml-[2vw]'>Details:</h4>
            <p className='ml-[3vw] font-semibold text-[1.5vw]'>State: {explore.details.state}</p>
            <p className='ml-[3vw] font-semibold text-[1.5vw] mt-[1.5vh]'>City: {explore.details.city}</p>
            <p className='ml-[3vw] font-semibold text-[1.5vw] mt-[1.5vh]'>Nearest Airport: {explore.details.nearestAirport}</p>
            <p className='ml-[3vw] font-semibold text-[1.5vw] mt-[1.5vh]'>Nearest Railway Station: {explore.details.nearestRailwayStation}</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default TripsPg1;
