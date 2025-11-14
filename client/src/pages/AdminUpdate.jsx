import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../store/auth';
import { toast } from 'react-toastify';


const AdminUpdate = () => {
  const [data, setData] = useState({
    username: "",
    email: "",
    phone: ""
  });

  const params = useParams();
  const { authorizationToken } = useAuth();

  // Fetch single user data
  const getSingleUserData = async () => {
    try {
      const response = await fetch(`http://localhost:3000/api/admin/users/${params.id}`, {
        method: "GET",
        headers: {
          Authorization: authorizationToken,
        }
      });

      const userData = await response.json();
      setData(userData);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getSingleUserData();
  }, []);

  // Handle input changes
  const handleInput = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://localhost:3000/api/admin/users/update/${params.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: authorizationToken,
        },
        body: JSON.stringify(data),
      });

      const updatedData = await response.json();
      console.log("Updated user:", updatedData);

      if (response.ok) {
        toast.success("User updated successfully!");
      }

      else{

         toast.error("Not updated!!");

      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-black text-white p-8 rounded-lg shadow-lg w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Update User</h2>

        <div className="mb-4">
          <label htmlFor="username" className="block mb-1">Username</label>
          <input
            type="text"
            id="username"
            name="username"
            value={data.username}
            onChange={handleInput}
            className="w-full px-4 py-2 rounded bg-gray-800 text-white focus:outline-none"
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="email" className="block mb-1">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={data.email}
            onChange={handleInput}
            className="w-full px-4 py-2 rounded bg-gray-800 text-white focus:outline-none"
            required
          />
        </div>

        <div className="mb-6">
          <label htmlFor="phone" className="block mb-1">Phone</label>
          <input
            type="text"
            id="phone"
            name="phone"
            value={data.phone}
            onChange={handleInput}
            className="w-full px-4 py-2 rounded bg-gray-800 text-white focus:outline-none"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-white text-black py-2 px-4 rounded hover:bg-gray-300 transition duration-200"
        >
          Update User
        </button>
      </form>
    </div>
  );
};

export default AdminUpdate;
