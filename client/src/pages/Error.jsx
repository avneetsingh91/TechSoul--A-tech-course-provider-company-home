import React from 'react';
import { NavLink } from 'react-router-dom';

const Error = () => {
  return (
    <section className="h-[90vh] bg-gray-900 flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-6xl font-extrabold text-white mb-4">404</h1>
      <h3 className="text-2xl font-semibold text-gray-100 mb-2">Sorry, page not found</h3>
      
      <p className="text-gray-400 max-w-xl mb-6">
        Oops! The page you are trying to access does not exist.
        If you believe there's an issue, feel free to report it and we will look into it.
      </p>

      <div className="flex gap-4">
        <NavLink 
          to="/contact" 
          className="px-6 py-2 bg-gray-700 text-white rounded hover:bg-gray-600 transition duration-300"
        >
          Report
        </NavLink>

        <NavLink 
          to="/" 
          className="px-6 py-2 bg-gray-700 text-white rounded hover:bg-gray-600 transition duration-300"
        >
          Return Home
        </NavLink>
      </div>
    </section>
  );
};

export default Error;
