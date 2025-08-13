
import React, { useState } from 'react';
import { AppConstants } from '../data/constants';

const ContactScreen = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Please enter your name';
    if (!formData.email) newErrors.email = 'Please enter your email';
    else if (!/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,4})+$/.test(formData.email))
      newErrors.email = 'Please enter a valid email';
    if (!formData.message) newErrors.message = 'Please enter your message';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length === 0) {
      alert('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
      setErrors({});
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="container">
      <h1>Get In Touch</h1>
      <p className="mt-4">
        Feel free to reach out if you have any questions or want to work together.
      </p>
      <div className="grid md:grid-2 mt-8">
        <div className="md:w-3/5 form-container">
          <h2>Send Message</h2>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="form-label">Name</label>
              <div className="flex items-center border border-gray-600 rounded">
                <span className="px-3 text-gray-400">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                </span>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
              {errors.name && <p className="form-error">{errors.name}</p>}
            </div>
            <div>
              <label className="form-label">Email</label>
              <div className="flex items-center border border-gray-600 rounded">
                <span className="px-3 text-gray-400">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                </span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
              {errors.email && <p className="form-error">{errors.email}</p>}
            </div>
            <div>
              <label className="form-label">Message</label>
              <div className="flex border border-gray-600 rounded">
                <span className="px-3 pt-2 text-gray-400">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 18H4V4h16v16zM6 8h12v2H6V8zm0 4h12v2H6v-2z"/>
                  </svg>
                </span>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="form-input"
                  rows="5"
                ></textarea>
              </div>
              {errors.message && <p className="form-error">{errors.message}</p>}
            </div>
            <button
              type="submit"
              className="btn btn-primary w-full"
            >
              Send Message
            </button>
          </form>
        </div>
        <div className="md:w-2/5">
          <h2 style={{ color: '#01c7e2' }}>Contact Information</h2>
          <div className="mt-6 space-y-4">
            <div className="p-4 bg-gray-800 rounded-lg border border-gray-700 flex items-center">
              <svg className="w-6 h-6 text-teal-500 mr-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              <div>
                <p className="font-bold">Email</p>
                <p>{AppConstants.email}</p>
              </div>
            </div>
            <div className="p-4 bg-gray-800 rounded-lg border border-gray-700 flex items-center">
              <svg className="w-6 h-6 text-teal-500 mr-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79a15.915 15.915 0 006.59 6.59l2.2-2.2a1 1 0 011.14-.22c1.26.42 2.61.65 4.01.65v4c0 1.1-.9 2-2 2C9.73 22 2 14.27 2 5.5c0-1.1.9-2 2-2h4c0 1.4.23 2.75.65 4.01a1 1 0 01-.22 1.14l-2.2 2.2z"/>
              </svg>
              <div>
                <p className="font-bold">Phone</p>
                <p>{AppConstants.phone}</p>
              </div>
            </div>
            <div className="p-4 bg-gray-800 rounded-lg border border-gray-700 flex items-center">
              <svg className="w-6 h-6 text-teal-500 mr-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z"/>
              </svg>
              <div>
                <p className="font-bold">Location</p>
                <p>{AppConstants.location}</p>
              </div>
            </div>
          </div>
          <h2 style={{ color: '#01c7e2', marginTop: '32px' }}>Find Me On</h2>
          <div className="mt-4 flex space-x-4">
            <a href={AppConstants.github} target="_blank" rel="noopener noreferrer" className="social-btn">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.22.68-.48v-1.7c-2.78.6-3.36-1.34-3.36-1.34-.46-1.16-1.12-1.47-1.12-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.64-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.564 9.564 0 0112 6.8c.85.004 1.71.11 2.52.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .26.18.58.69.49A10.005 10.005 0 0022 12c0-5.52-4.48-10-10-10z" />
              </svg>
            </a>
            <a href={AppConstants.linkedin} target="_blank" rel="noopener noreferrer" className="social-btn">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.327-.024-3.037-1.85-3.037-1.853 0-2.137 1.446-2.137 2.94v5.666H9.351V9h3.414v1.561h.048c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.914-2.063-2.042 0-1.127.919-2.042 2.063-2.042s2.063.914 2.063 2.042c0 1.128-.919 2.042-2.063 2.042zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
              </svg>
            </a>
            <a href={AppConstants.twitter} target="_blank" rel="noopener noreferrer" className="social-btn">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactScreen;