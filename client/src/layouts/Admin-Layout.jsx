import React from 'react'
import { Navigate, NavLink, Outlet } from 'react-router-dom'
import { FaUser, FaRegListAlt } from "react-icons/fa";
import { FaMessage } from "react-icons/fa6";
import { IoHome } from "react-icons/io5";
import { useAuth } from '../store/auth';


const AdminLayout = () => {

  const {isLoading,user } = useAuth()

  if(isLoading){
    return <h1>Loading....</h1>
  }

  if(!user.isAdmin){
    return <Navigate to="/" />
  }
  return (
    <div className='text-white'>
      

      <nav>
        <ul className='flex gap-5 m-10'>
        <li ><NavLink to="/admin/users"  className="flex items-center gap-2"> <FaUser/><span>Users</span></NavLink></li>
        <li ><NavLink to="/admin/contacts"  className="flex items-center gap-2"> <FaMessage /> <span>Contacts</span></NavLink></li>
        <li ><NavLink to="/service"  className="flex items-center gap-2"><FaRegListAlt/> <span>Services</span> </NavLink></li>
        <li ><NavLink to="/" className="flex items-center gap-2"> <IoHome/>  <span>Home</span> </NavLink></li>
        </ul>
      </nav>
       <Outlet/>
    </div>
   
  )
}

export default AdminLayout
