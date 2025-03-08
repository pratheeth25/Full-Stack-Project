import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 px-[2vw]">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center ">
        <div className="mb-6 md:mb-0">
          <img src="https://res.cloudinary.com/den2kvu2j/image/upload/v1735468578/qwlw34uy58bcjtssstxf.png" alt="exTraventure Logo" className="w-32 mb-4" />
          <h3 className="text-2xl font-bold">exTraventure</h3>
          <p className="mt-2 text-gray-400">Discover the adventure of a lifetime with us!</p>
        </div>
        <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-8">
          <div>
            <h4 className="font-semibold mb-2">Quick Links</h4>
            <ul>
              <li><Link to="/" className="text-gray-400 hover:text-white">Home</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-white">About Us</Link></li>
              <li><Link to="/trips" className="text-gray-400 hover:text-white">Trips</Link></li>
              <li><Link to="/explore" className="text-gray-400 hover:text-white">Explore</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Company</h4>
            <ul>
              
              <li><Link to="/blog" className="text-gray-400 hover:text-white">Blog</Link></li>
              
              <li><Link to="/terms" className="text-gray-400 hover:text-white">Terms of Service</Link></li>
              <li><Link to="/privacy" className="text-gray-400 hover:text-white">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-8">
          <div>
            <h4 className="font-semibold mb-2">Contact Us</h4>
            <ul>
              <li className="text-gray-400">Phone: +91 9900x 93xxx</li>
              <li className="text-gray-400">Email: contact@extraventure.com</li>
              <li className="text-gray-400">Address: 123 random street, Basavanagudi, Bengaluru <br />
              Karnataka, India</li>
            </ul>
          </div>
          <div >
            <h4 className="font-semibold mb-2">Follow Us</h4>
            <ul className="flex space-x-4">
              <li><a href="#" className="text-gray-400 hover:text-white">Facebook</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Twitter</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Instagram</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">LinkedIn</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-8 text-center text-gray-400">
        &copy; {new Date().getFullYear()} exTraventure. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
