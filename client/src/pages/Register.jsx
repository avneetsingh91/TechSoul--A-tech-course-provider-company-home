import React from 'react';
import { useState } from 'react'
import { useNavigate} from 'react-router-dom'
import { useAuth } from '../store/auth';
import { toast } from 'react-toastify';

const Register = () => {

  const [user, setuser] = useState({
    username: "",
    phone: "",
    email: "",
    password: "",
  })


  const handleInput = (e) => {
    console.log(e)

    const name = e.target.name
    const val = e.target.value

    setuser({
      ...user,
      [name]: val
    }
    )
  }

  const navigate= useNavigate()
  
  const {storeTokenInLS}= useAuth()

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      const response = await fetch("http://localhost:3000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",

        },
        body: JSON.stringify(user)
      })

     const res_data = await response.json()
      console.log("res from server", res_data.extraDetails)

      if (response.ok) {

        toast.success("Registered Successfully.")

      storeTokenInLS(res_data.token)

        setuser({
          username: "",
          phone: "",
          email: "",
          password: "",

        })
     
       navigate("/")
      }
      else{
        toast.error(res_data.extraDetails? res_data.extraDetails:res_data.message)
      }

    }

    catch (error) {
      console.log(error)
    }

  }

  return (

    <div className="h-[100vh] grid grid-cols-1 md:grid-cols-2 text-white ">
      {/* Left Column - Image */}
      <div className="flex items-center justify-center ">
        <img
          src="/images/register.png" // Replace with your image path
          alt="Register"
          className="h-auto object-contain"
          width="400"
          height="400"
        />
      </div>

      {/* Right Column - Registration Form */}
      <div className="flex items-center justify-center p-6">
        <form onSubmit={handleSubmit} className="w-full max-w-md bg-gray-600 shadow-md rounded px-6 py-5">
          <h2 className="text-2xl font-bold mb-5 text-center">Create an Account</h2>

          <div className="mb-3">
            <label className="block mb-1" htmlFor="username">
              Username
            </label>
            <input
              name="username"
              type="text"
              placeholder="Enter username"
              className="w-full  px-3 py-2 rounded border border-gray-300"
              required
              onChange={handleInput}
              value={user.username}
            />
          </div>

          <div className="mb-3">
            <label className="block mb-1" htmlFor="phone">
              Phone
            </label>
            <input
              name="phone"
              type="text"
              placeholder="Enter phone number"
              className="w-full  px-3 py-2 border border-gray-300 "
              required
              onChange={handleInput}
              value={user.phone}
            />
          </div>

          <div className="mb-3">
            <label className="block mb-1" htmlFor="email">
              Email
            </label>
            <input
              name="email"
              type="email"
              placeholder="Enter email"
              className="w-full  px-3 py-2 border border-gray-300 "
              required
              onChange={handleInput}
              value={user.email}
              autoComplete='off'
            />
          </div>

          <div className="mb-5">
            <label className="block mb-1" htmlFor="password">
              Password
            </label>
            <input
              name="password"
              type="password"
              placeholder="Enter password"
              className="w-full  px-3 py-2 border border-gray-300 "
              required
              onChange={handleInput}
              value={user.password}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-700 text-white font-semibold py-2 px-4 rounded hover:bg-blue-600 transition"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
