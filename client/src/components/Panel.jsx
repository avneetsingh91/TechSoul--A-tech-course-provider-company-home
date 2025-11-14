import React from 'react';

const Panel = () => {
  return (
    <div className="w-full max-w-5xl mx-auto mt-10">
      <div className="flex flex-col md:flex-row gap-6 md:gap-3 bg-white text-black rounded-3xl border px-4 py-6 justify-center items-center">

        {/* Item 1 */}
        <div className="flex flex-col justify-center items-center w-full md:w-52">
          <span className="text-4xl font-bold">50+</span>
          <p>Registered Companies</p>
        </div>

        {/* Separator */}
        <div className="hidden md:block w-px h-12 bg-gray-700"></div>

        {/* Item 2 */}
        <div className="flex flex-col justify-center items-center w-full md:w-52">
          <span className="text-4xl font-bold">100,000</span>
          <p>Happy Clients</p>
        </div>

        {/* Separator */}
        <div className="hidden md:block w-px h-12 bg-gray-700"></div>

        {/* Item 3 */}
        <div className="flex flex-col justify-center items-center w-full md:w-52">
          <span className="text-4xl font-bold">500+</span>
          <p>Well-Known Developers</p>
        </div>

        {/* Separator */}
        <div className="hidden md:block w-px h-12 bg-gray-700"></div>

        {/* Item 4 */}
        <div className="flex flex-col justify-center items-center w-full md:w-52">
          <span className="text-4xl font-bold">24/7</span>
          <p>Services</p>
        </div>
      </div>
    </div>
  );
};

export default Panel;
