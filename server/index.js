const express = require("express")
const cors = require("cors")
const routerTodo = require("./routes/info.routes")
const routeruser = require("./routes/users.routes")
require("dotenv").config()
const PORT = process.env.PORT || 3000


const ex_app = express()

ex_app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}))
ex_app.use(express.json())
ex_app.use(routerTodo)
ex_app.use(routeruser)


ex_app.listen(PORT ,() =>{
    console.log("server is running at:" +PORT);
    
})