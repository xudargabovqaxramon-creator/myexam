const {Router} = require("express")
const { register, login } = require("../controller/user.controller")
const checking = require("../middleware/user.checking")

const routeruser= Router()

routeruser.post("/register" , register)
routeruser.post("/login" , login)


module.exports = routeruser