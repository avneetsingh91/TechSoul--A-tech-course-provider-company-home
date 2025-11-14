import React from 'react';
import Panel from '../components/panel';
import { useAuth } from '../store/auth';

const About = () => {

  const {user }= useAuth()
  return (
    <>
      <div className="min-h-screen bg-black text-gray-200 px-6 py-12 max-w-6xl mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Left side: Text content */}
          <div className="text-left">
            <p className='text-xl'> Welcome {user? `${user.username} to our website `: `to our website`}</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">WHY CHOOSE US?</h2>
            <p className="text-base md:text-lg leading-relaxed">
              At <strong>TechSoul</strong>, we deliver tailored technology solutions that empower businesses to grow and innovate. As a trusted IT partner, we specialize in software development, cloud services, cybersecurity, and data analytics.
              <br /><br />
              Our client-first approach ensures transparent communication and solutions built to evolve with your needs. We combine technical expertise with deep industry knowledge to help you overcome challenges and seize opportunities.
              <br /><br />
              Choose <strong>TechSoul</strong> for reliable, scalable, and future-ready IT solutions designed to create real business impact.
            </p>

            <div className="buttons flex flex-col sm:flex-row gap-4 sm:gap-5 mt-6">
              <button className='bg-orange-400 font-bold border rounded px-4 py-2 text-amber-100 hover:bg-orange-500 transition'>
                <a href="/service">Connect Now</a>
              </button>
              <button className='font-bold border rounded px-4 py-2 text-amber-100 hover:bg-gray-700 transition'>
                <a href="/about">Learn More</a>
              </button>
            </div>
          </div>

          {/* Right side: Image */}
          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80"
              alt="Tech team collaborating"
              className="rounded-lg shadow-lg max-w-full h-auto"
            />
          </div>
        </div>

        {/* Panel section below */}
        <div className="mt-12">
          <Panel />
        </div>

      </div>
    </>
  );
};

export default About;
