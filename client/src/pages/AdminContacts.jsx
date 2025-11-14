import React, { useEffect, useState } from 'react';
import { useAuth } from '../store/auth';
import { toast } from 'react-toastify';

const AdminContacts = () => {
  const [messages, setMessages] = useState([]);
  const { authorizationToken} = useAuth();

  const getMessages = async () => {
    try {
      const response = await fetch(`http://localhost:3000/api/admin/contacts`, {
        method: 'GET',
        headers: {
          
          Authorization: authorizationToken,
        },
      });

      const data = await response.json();
      console.log("Fetched contacts:", data);
      setMessages(data);
      
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };

  useEffect(() => {
    getMessages();
  }, []);

  

  const deleteContactById = async(id) => {

    try {
      
    const response =await fetch(`http://localhost:3000/api/admin/contacts/delete/${id}`,{
      method:"DELETE",
      headers:{
        Authorization: authorizationToken,
      }

    })
     
   



    if(response.ok){
      getMessages()
      toast.success("Deleted successfully")
    }
    else{
      toast.error("Not Deleted!Error!!")
    }

    } catch (error) {
      console.log(error)
      
    }
    
  }
  

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Contact Messages</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {messages.length === 0 ? (
          <p className="text-center text-gray-400">No messages found.</p>
        ) : (
          messages.map((msg) => (
            <div
              key={msg._id}
              className="bg-black border border-gray-700 p-6 rounded-lg shadow-lg"
            >
              <h2 className="text-xl font-semibold mb-2">{msg.username}</h2>
              <p className="text-gray-400 mb-1">
                <span className="font-medium text-white">Email:</span> {msg.email}
              </p>
              <p className="text-gray-300 mt-4">
                <span className="font-medium text-white">Message:</span><br /> {msg.message}
              </p>
              <button onClick={()=>deleteContactById(msg._id)}>Delete!</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminContacts;
