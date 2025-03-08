import React from 'react';

function ContactPg() {
  return (
    <div className="relative flex items-center justify-center min-h-screen overflow-hidden bg-gray-100">
      <video
        src="https://res.cloudinary.com/den2kvu2j/video/upload/v1735658282/b0lkpib6yxjuprntpu0j.mp4"
        autoPlay
        loop
        muted
        className="absolute z-10 w-auto min-w-full min-h-full max-w-none opacity-70"
      />
      <div className="relative z-20 w-full max-w-4xl bg-white bg-opacity-40 p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-center">Contact Us</h2>
        <div className="text-gray-700 space-y-6">
          <p className="text-lg text-center">
            We're here to help and answer any question you might have.
            We look forward to hearing from you!
          </p>
          <div className="flex flex-col items-center space-y-4">
            <div>
              <p className="font-semibold">Phone:</p>
              <p>+91 9900x 93xxx</p>
            </div>
            <div>
              <p className="font-semibold">Email:</p>
              <p>contact@extraventure.com</p>
            </div>
            <div>
              <p className="font-semibold">Address:</p>
              <p>123 random street, Basavanagudi, Bengaluru <br />
                      Karnataka, India
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPg;
