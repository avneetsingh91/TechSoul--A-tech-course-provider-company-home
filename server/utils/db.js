const mongoose = require("mongoose");

const URI = process.env.MONGO_URI

const connectDb = async()=>{
   
    try {

        await mongoose.connect(URI)
        console.log("connection suucessful")
        
    } catch (error) {

        console.error("connection to database is failed")
        process.exit(0)
        
    }
    

}


module.exports= connectDb