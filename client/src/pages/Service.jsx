import React, { useState } from 'react';
import { useAuth } from '../store/auth';

const Service = () => {
  const { services } = useAuth();

  const minPrice = 100;
  const maxPrice = 1000;

  const [price, setPrice] = useState(900);

  const handleChange = (e) => {
    setPrice(Number(e.target.value));
  };

  
  const extractPrice = (priceString) =>
    Number(priceString.replace(/\$/g, '').trim());

  const filteredServices = services.filter(
    (s) => extractPrice(s.price) <= price
  );

  return (
    <div className="m-10">
      {/* Price Slider */}
      <div className="mb-6">
        <label htmlFor="priceRange" className="block text-white font-semibold mb-2">
          Filter by Price (up to ${price})
        </label>
        <input
          type="range"
          id="priceRange"
          min={minPrice}
          max={maxPrice}
          value={price}
          onChange={handleChange}
          className="w-full"
        />
      </div>

      {/* Services List */}
      <div className="card-container text-white grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {filteredServices.length > 0 ? (
          filteredServices.map((currEle, index) => (
            <div key={index} className="card border-2 border-gray-700 rounded-md overflow-hidden">
              <div className="img flex justify-center mt-3">
                <img
                  src="images/design.png"
                  alt={currEle.service}
                  width="300"
                  height="300"
                  className="object-cover"
                />
              </div>

              <div className="details p-4">
                <ul>
                  <li className="flex justify-between text-sm font-semibold mb-2">
                    <span>{currEle.provider}</span>
                    <span>{currEle.price}</span>
                  </li>
                  <li className="text-2xl font-bold mb-2">{currEle.service}</li>
                  <li className="text-sm">{currEle.description}</li>
                </ul>
              </div>
            </div>
          ))
        ) : (
          <p className="text-white text-lg col-span-full">No services found under ${price}</p>
        )}
      </div>
    </div>
  );
};

export default Service;
