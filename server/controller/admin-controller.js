const  User = require("../models/user-model")
const  Contact = require("../models/contact-model")


// logic for admin users
const getAllUsers = async (req, res) => {

    try {

        const users =await User.find({}, {password:0})
        console.log(users)

        if(!users ||  users.length ===0){
           return  res.status(404).json({message:"No users "})
        }
        
        return res.status(200).json(users)
    } catch (error) {

        next(error)
        
    }

}


// logic to delete user

const deleteUserById = async(req, res) => {

  try { const id = req.params.id
   await  User.deleteOne({_id:id})

   return res.status(200).json({message:"User deleted successfully"})
}

catch(error){
   next(error)

}

  }
  
//   logic to get single user 
  const getUserById = async(req, res) => {

  try { 
    const id = req.params.id
    const data =  await  User.findOne({_id:id})

   return res.status(200).json(data)
}

catch(error){
   next(error)

}

  
}


// logic to update user

const updateUserById = async(req, res)=>{

   try {

     const id = req.params.id

     const updatedUserData = req.body

     const updatedData =await User.updateOne(
        {_id:id},
        { $set:updatedUserData , }
    
    )
      
    res.status(200).json(updatedData)
    
   }
    catch (error) {
    next(error)
    
   }

}

// logic for admin contact
const getAllContacts = async (req, res) => {

    try {

        const contacts =await Contact.find()
        console.log(contacts)

        if(!contacts ||  contacts.length ===0){
           return  res.status(404).json({message:"No Contacts found"})
        }
        
        return res.status(200).json(contacts)
    } catch (error) {

        next(error)
        
    }

}

// logic to delete the contact 

const deleteContactById = async(req, res) => {

  try { 
    const id = req.params.id
    await  Contact.deleteOne({_id:id})

   return res.status(200).json({message:"Contact deleted successfully"})
}

catch(error){
   next(error)

}

  }


module.exports = {getAllUsers,getAllContacts, deleteUserById, getUserById, updateUserById, deleteContactById}
