import React, { useState, useEffect } from 'react';
import { useAuth } from '../store/auth';
import { Link } from 'react-router-dom';

const AdminUser = () => {
  const { authorizationToken } = useAuth();
  const [users, setUsers] = useState([]);

  

  const getAllUserData = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/admin/users', {
        method: 'GET',
        headers: {
          Authorization: authorizationToken,
        },
      });

      const data = await response.json();
      console.log("userdatafront",data);
      setUsers(data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  useEffect(() => {
    getAllUserData();
  }, []);


  const deleteUser =async(id) => {

    try {
      const response = await fetch(`http://localhost:3000/api/admin/users/delete/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: authorizationToken,
        },
      });

      const data = await response.json();
      console.log("Users after delete",data);
      if (response.ok){
        
         getAllUserData();

      }
       
     
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  

    console.log("delteionn",id)


    
  }
  

  return (
    <section className="flex justify-center items-center flex-col">
      <header>
        <div className="head text-3xl font-medium">Admin Users Data</div>
      </header>

      <main>
        <table className="border mt-4 bg-white text-black rounded-xl ">
          <thead>
            <tr>
              <th className="border px-9 py-4">Name</th>
              <th className="border px-9 py-4">Email</th>
              <th className="border px-9 py-4">Phone</th>
              <th className="border px-9 py-4">Update</th>
              <th className="border px-9 py-4">Delete</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={index}>
                <td className="border px-9 py-4">{user.username}</td>
                <td className="border px-9 py-4">{user.email}</td>
                <td className="border px-9 py-4">{user.phone}</td>
                <td className="border px-9 py-4">
                 <Link className='bg-gray-400 px-2 border rounded-4xl text-white py-1 border-gray-500' to={`/admin/user/${user._id}/edit`}>Edit</Link>
                </td>
                <td className="border px-9 py-4">
                  <button onClick={()=>deleteUser(user._id)} className=" bg-gray-900 px-2 border rounded-4xl border-gray-900 text-white">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </section>
  );
};

export default AdminUser;
