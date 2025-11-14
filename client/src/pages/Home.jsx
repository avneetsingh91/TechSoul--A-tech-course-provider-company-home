import React from 'react'

const Home = () => {
  return (
    <>
      <main>
        <section className='hero text-white m-5 md:m-10'>

          {/* pic + content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="homepage-intro mt-10 md:mt-0">
              <h1 className='text-2xl md:text-3xl font-semibold mb-4'>
                Welcome to <span className='text-orange-300'>TechSoul</span>
              </h1>
              <p className='mb-6 text-sm md:text-base leading-relaxed'>
                At Tech Soul, we provide cutting-edge technical solutions that empower businesses to thrive in the digital era. From startups to global enterprises, our smart technologies and future-ready strategies drive growth, streamline operations, and spark innovation. Partner with us and lead the world forward.
              </p>

              <div className="buttons flex flex-col sm:flex-row gap-4 sm:gap-5 mt-5">
                <button className='bg-orange-400 font-bold border rounded px-4 py-2 text-amber-100 hover:bg-orange-500 transition'>
                  <a href="/service">Connect Now</a>
                </button>
                <button className='font-bold border rounded px-4 py-2 text-amber-100 hover:bg-gray-700 transition'>
                  <a href="/about">Learn More</a>
                </button>
              </div>
            </div>

            <div className="image flex justify-center items-center">
              <img 
                src="images/Home.png" 
                alt="TechSoul hero" 
                className="max-w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>

          {/* panel */}
          <div className="pannel flex flex-col sm:flex-row gap-6 bg-white text-black h-auto sm:h-28 justify-center items-center w-full max-w-5xl mx-auto mt-10 border rounded-3xl px-4 py-6 sm:py-0">
            <div className="ele1 w-full sm:w-52 flex flex-col justify-center items-center">
              <span className="text-4xl font-bold">50+</span>
              <p>Registered Companies</p>
            </div>

            <div className="hidden sm:block w-px h-12 bg-gray-700"></div> {/* Vertical Line */}

            <div className="ele1 w-full sm:w-52 flex flex-col justify-center items-center">
              <span className="text-4xl font-bold">100,000</span>
              <p>Happy Clients</p>
            </div>

            <div className="hidden sm:block w-px h-12 bg-gray-700"></div>

            <div className="ele1 w-full sm:w-52 flex flex-col justify-center items-center">
              <span className="text-4xl font-bold">500+</span>
              <p>Well-Known Developers</p>
            </div>

            <div className="hidden sm:block w-px h-12 bg-gray-700"></div>

            <div className="ele1 w-full sm:w-52 flex flex-col justify-center items-center">
              <span className="text-4xl font-bold">24/7</span>
              <p>Services</p>
            </div>
          </div>

          {/* below */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <div className="image flex justify-center items-center">
              <img 
                src="images/Home2.png" 
                alt="TechSoul team" 
                className="max-w-full h-auto rounded-lg shadow-lg"
              />
            </div>

            <div className="home2 mt-6 md:mt-20 text-center md:text-left">
              <p className="mb-2 text-sm md:text-base">We are here to help You</p>
              <h1 className='text-2xl md:text-3xl font-semibold mb-4'>
                Get Started today <span className='text-orange-300'>TechSoul</span>
              </h1>
              <p className='mb-6 text-sm md:text-base leading-relaxed'>
                Ready to take the first step toward digital success? Join Tech Soul and unlock powerful technical solutions tailored to your business. Let’s build the future — together.
              </p>

              <div className="buttons flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center md:justify-start">
                <button className='bg-orange-400 font-bold border rounded px-4 py-2 text-amber-100 hover:bg-orange-500 transition'>
                  <a href="/contact">Contact Us</a>
                </button>
                <button className='font-bold border rounded px-4 py-2 text-amber-100 hover:bg-gray-700 transition'>
                  <a href="/about">Learn More</a>
                </button>
              </div>
            </div>
          </div>

        </section>
      </main>
    </>
  )
}

export default Home
