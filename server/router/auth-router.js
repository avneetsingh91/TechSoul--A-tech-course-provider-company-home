const express = require("express")
const router = express.Router()
const authcontrollers= require("../controller/auth-controller")
const {signupschema, loginschema}= require("../validators/auth-validator")
const validate= require("../middlewares/validate-middleware")
const authMiddleware = require("../middlewares/auth-middleware")

router.route("/").get(authcontrollers.home)

router.route("/register").post(validate(signupschema),authcontrollers.register)
router.route("/login").post(validate(loginschema),authcontrollers.login)
router.route("/user").get(authMiddleware,authcontrollers.user)


module.exports = router


