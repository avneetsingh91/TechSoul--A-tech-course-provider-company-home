const {z}= require("zod")

const loginschema = z.object({

    email: z
    .string({ required_error: "Email is required" })
    .trim()
    .email({ message: "Invalid email address" })
    .min(3, { message: "minimum charcter must be at least 3" })
    .max(255, { message: "max char can be 255" }),

    
  password: z
    .string({ required_error: "Password is required" })
    .trim()
    .min(7, { message: "Password must be at least 8 characters" })
    .max(100, { message: "Password must be at most 100 characters" }),

})

const signupschema = loginschema.extend({
  username: z
    .string({ required_error: "Name is required" })
    .trim()
    .min(3, { message: "minimum charcter must be at least 3" })
    .max(255, { message: "max char can be 255" }),



  phone: z
    .string({ required_error: "Phone number is required" })
    .trim()
    .min(10, { message: "Phone number must be at least 10 digits" })
    .max(15, { message: "Phone number must be at most 15 digits" }),


});


module.exports= {signupschema,loginschema}