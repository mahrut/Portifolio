import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AppConstants } from '../data/constants';

const HomeScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 flex justify-center">
          <div className="profile-image-container">
            <img
              src="/images/profile.jpg"
              alt="Profile"
              className="profile-image"
            />
          </div>
        </div>
        <div className="md:w-1/2 text-center md:text-left">
          <p style={{ color: '#01a7c2', fontSize: '20px' }}>Hello, I'm</p>
          <h1 style={{ color: '#01c7e2', fontSize: '48px' }}>{AppConstants.name}</h1>
          <p style={{ color: '#b0b0b0', fontSize: '24px', marginTop: '8px' }}>{AppConstants.title}</p>
          <p style={{ marginTop: '24px', lineHeight: '1.5' }}>{AppConstants.aboutMe}</p>
          <div className="mt-6 flex justify-center md:justify-start space-x-4">
            <button
              onClick={() => navigate('/contact')}
              className="btn btn-primary"
            >
              Contact Me
            </button>
            <button
              onClick={() => navigate('/projects')}
              className="btn btn-outline"
            >
              View Projects
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;