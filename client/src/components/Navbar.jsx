import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../store/auth';

const Navbar = () => {

  const {IsLoggedIn}= useAuth()
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full bg-gray-600 p-4 flex justify-between items-center">
      <div className="logo text-2xl font-bold text-orange-300">
        TechSoul
      </div>

      {/* Hamburger button for mobile */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-white md:hidden focus:outline-none"
        aria-label="Toggle menu"
      >
        {isOpen ? (
          // X icon when menu is open
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          // Hamburger icon when menu is closed
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
          </svg>
        )}
      </button>

      {/* Navigation menu */}
      <nav>
        <ul
          className={`
            flex flex-col md:flex-row md:gap-4 text-white
            absolute md:static bg-gray-600 md:bg-transparent
            top-16 left-0 w-full md:w-auto
            transition-all duration-300 ease-in-out
            overflow-hidden
            ${isOpen ? 'max-h-60' : 'max-h-0 md:max-h-full'}
          `}
        >
          <li className='hover:text-orange-300 px-4 py-2 md:p-0'>
            <NavLink to='/' onClick={() => setIsOpen(false)}>Home</NavLink>
          </li>
          <li className='hover:text-orange-300 px-4 py-2 md:p-0'>
            <NavLink to='/about' onClick={() => setIsOpen(false)}>About</NavLink>
          </li>
          <li className='hover:text-orange-300 px-4 py-2 md:p-0'>
            <NavLink to='/service' onClick={() => setIsOpen(false)}>Services</NavLink>
          </li>
          <li className='hover:text-orange-300 px-4 py-2 md:p-0'>
            <NavLink to='/contact' onClick={() => setIsOpen(false)}>Contact</NavLink>
          </li>
          
          { IsLoggedIn ?  <li className='hover:text-orange-300 px-4 py-2 md:p-0'>
            <NavLink to='/logout' onClick={() => setIsOpen(false)}>Logout</NavLink>

          </li>
          :<>
          
          <li className='hover:text-orange-300 px-4 py-2 md:p-0'>
            <NavLink to='/register' onClick={() => setIsOpen(false)}>Register</NavLink>
          </li>
          <li className='hover:text-orange-300 px-4 py-2 md:p-0'>
            <NavLink to='/login' onClick={() => setIsOpen(false)}>Login</NavLink>
          </li>
          </>
          
        }
         

          
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
