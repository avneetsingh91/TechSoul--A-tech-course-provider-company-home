require("dotenv").config();
const express = require('express')
const cors = require('cors')
const app = express()
const authRoute = require("./router/auth-router");
const connectDb= require("./utils/db");
const errorMiddleware = require("./middlewares/error-middleware");

const contactRoute  = require("./router/contact-router")
const serviceRoute = require("./router/service-router")
const adminRoute = require("./router/admin-router")


const port = 3000

const corsOptions ={
  origin:'http://localhost:5173',
  methods: "GET, POST , PUT , DELETE , PATCH, HEAD",
  credentials: true
  
}
app.use(cors(corsOptions))

app.use(express.json())

app.use("/api/auth", authRoute)
app.use("/api/form", contactRoute)
app.use("/api/data", serviceRoute)

// route for admin

app.use("/api/admin", adminRoute)


app.use(errorMiddleware)


connectDb().then(()=>{

  app.listen(port, () => {
  console.log(`Example app listening on http://localhost:${port}/api/auth  `)
})

});

