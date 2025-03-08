import React, { useState,useContext } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from '../context/auContext';

function Navbar() {
  { const [dropdownOpen, setDropdownOpen] = useState(false);
     const { user } = useContext(AuthContext);
     const navigate = useNavigate(); 
     const handleUserClick = () => { setDropdownOpen(!dropdownOpen); 

     };
     const handleRoleChange = (role) => 
      { if (role === 'Admin'){
        console.log(user.data)
         { if (user.data?.role === 'admin')
           { navigate('/admin'); } 
           else { navigate('/admin/reg'); } }
         }
           else { navigate('/user'); }
           setDropdownOpen(false);
  };

  return (
    <>
      <nav className='z-[999] w-full h-16 px-10 mt-[2vh] mb-[2vh] flex justify-between items-center bg-[#13294b] shadow-lg rounded-lg'>
        <div className='flex items-center'>
          <div className='logo w-[10vw] h-[6vh] bg-[url("https://res.cloudinary.com/den2kvu2j/image/upload/v1735468578/qwlw34uy58bcjtssstxf.png")] bg-contain bg-no-repeat'></div>
          <span className='text-3xl font-bold text-white ml-2'>exTraventure</span>
        </div>
        <div className='flex gap-8 items-center'>
          {["Home", "Explore", "Trips", "Contact", "Login"].map((item) => (
            <Link to={'/' + item.toLowerCase()} key={item} className='text-lg font-semibold text-white hover:text-[#f6e05e] transition duration-300'>
              {item}
            </Link>
          ))}
        </div>
        <div
          className='w-[3vw] h-[3vw] rounded-full bg-yellow-500 flex items-center justify-center text-black font-semibold shadow-md cursor-pointer hover:bg-yellow-400 transition duration-300 relative'
          onClick={handleUserClick}
        >
          {dropdownOpen && (
            <div className='absolute top-full mt-2 w-40 bg-white rounded-md shadow-lg'>
              <div
                onClick={() => handleRoleChange('User')}
                className='block px-4 py-2 text-black hover:bg-gray-200 transition duration-300 cursor-pointer'
              >
                User
              </div>
              <div
                onClick={() => handleRoleChange('Admin')}
                className='block px-4 py-2 text-black hover:bg-gray-200 transition duration-300 cursor-pointer'
              >
                Admin
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
}

export default Navbar;
