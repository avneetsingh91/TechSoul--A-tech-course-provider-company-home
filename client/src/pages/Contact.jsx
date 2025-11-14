import React, { useState } from 'react';
import { useAuth } from '../store/auth';

const Contact = () => {
   
  const defaultContactDetails= {
    username: '',
    email: '',
    message: '',
  }

  const [contact, setContact] = useState(defaultContactDetails);

const [userData, setUserData] = useState(true)

  const {user}= useAuth()

  if(userData && user){

    setContact({
      username:user.username,
      email: user.email,
      message:""
    })

    setUserData(false)
  }

  const handleInput = (e) => {
    const { name, value } = e.target;
    setContact(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    
    try {
      
    
    const response = await  fetch("http://localhost:3000/api/form/contact" ,{
      method:"POST",
      headers:{
        "Content-Type":"application/json",
      },

      body: JSON.stringify(contact)
    })

   if (response.ok){
    setContact(defaultContactDetails);
    alert("Your response has been submitted successfully .")

    const data = await response.json()
    console.log(data)
   }

  }

   catch (error) {
    alert("message not sent")
      console.log(error)
    }



    console.log('Submitted:', user);

    // Optional reset
    setContact(defaultContactDetails);
  };

  return (
    <main className=" bg-[#0f0f0f] text-white flex items-center justify-center px-4">
      <section className="w-full max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center w-[90%] mx-auto bg-[#1a1a1a] rounded-lg shadow-lg p-6">

          {/* Left - Image */}
          <div className="flex justify-center">
            <img
              src="images/about.png"
              alt="contact us"
              className="w-[400px] md:w-[400px] h-auto object-contain"
            />
          </div>

          {/* Right - Form */}
          <div className="flex justify-center">
            <form
              onSubmit={handleSubmit}
              className="w-full max-w-sm bg-[#121212] p-6 rounded-md shadow border border-gray-700"
            >
              <h2 className="text-2xl font-semibold mb-4 text-center text-white">Contact Us</h2>

              <div className="mb-4">
                <label htmlFor="username" className="block text-sm mb-1">Username</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={contact.username}
                  onChange={handleInput}
                  required
                  className="w-full bg-[#2a2a2a] text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your name"
                />
              </div>

              <div className="mb-4">
                <label htmlFor="email" className="block text-sm mb-1">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={contact.email}
                  onChange={handleInput}
                  required
                  className="w-full bg-[#2a2a2a] text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your email"
                />
              </div>

              <div className="mb-4">
                <label htmlFor="message" className="block text-sm mb-1">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={contact.message}
                  onChange={handleInput}
                  required
                  className="w-full bg-[#2a2a2a] text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Your message"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded transition duration-200"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
        
        <section className="map">

          <iframe 
          className='mx-auto'
          
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d487132.85767030966!2d77.79606177343754!3d17.472850000000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb92320a27f5a9%3A0xf7ffe9c0885c159b!2sNovotel%20Hyderabad%20Convention%20Centre!5e0!3m2!1sen!2sin!4v1754466759110!5m2!1sen!2sin" width="90%" height="450"  allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
        </section>

      </section>
    </main>
  );
};

export default Contact;
