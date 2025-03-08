import React from 'react';
import Landingpg from '../components/landingpg';
import Suggestions from '../components/Suggestions';
import Contentpg1 from '../components/Contentpg1';
function Mainpg() {
  return (
    <>
      <Landingpg />
      <div className='px-10 py-20'>
      <Suggestions/>
      </div>
      <Contentpg1/>
      
    </>
  )
}

export default Mainpg;