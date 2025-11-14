const User = require("../models/user-model");
const bcrypt = require('bcrypt');

// logic for home
const home = async (req, res) => {
  try {

    res.status(201).send("hello Avi");

  } catch (error) {

    res.status(400).send({ msg: "not found" });
  }
};


// logic for register
const register = async (req, res) => {

  try {
    const { username, email, phone, password } = req.body;
    // check if user exist 
    const userExist = await User.findOne({ email });

    if (userExist) {
      return res.status(400).json({ message: "user already exist" });
    }

    // hash password
    // const saltRound=10;
    // const hashPassword=  await bcrypt.hash(password, saltRound)

    const userCreated = await User.create({ username, email, phone, password });

    res.json(
      {
        msg: "registration successful",
        token: await userCreated.generateToken(),
        userId: userCreated._id.toString()
      });
  } catch (error) {

    res.status(400).json({ msg: "Registration failed", error: error.message });
  }
};

// logic for login 

const login = async (req, res) => {

  try {

    const { email, password } = req.body;

    const userExist = await User.findOne({ email });

    if (!userExist) {
      return res.status(400).json({ message: "invalid email" });
    }

    const user = await userExist.comparePassword(password)

    if (user) {
      res.status(200).json({
        msg: "login successful",
        token: await userExist.generateToken(),
        userId: userExist._id.toString()
      })
    }

    else {

      res.status(401).json({
        message: "invalid password or email",
      })

    }

  }

  catch (error) {
    res.status(500).json({ msg: "server error" })
  }


}

// LOGIC FOR USER DATA GETTING

const user = async (req, res) => {

  try {

    const userData = req.user;
    console.log(userData)

    res.status(200).json({userData})

  } catch (error) {

    console.log(`error from the user route ${error}`)

  }
  

}


module.exports = { home, register, login , user};
