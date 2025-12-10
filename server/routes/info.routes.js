const {Router} = require("express")
const { get_td, one_td, put_td, td_post, delete_td, get_done_todo } = require("../controller/info.controller")
const checking = require("../middleware/user.checking")

const routerTodo = Router()

routerTodo.get("/all_todo",checking, get_td)
routerTodo.get("/all_done_todo", checking,get_done_todo)
routerTodo.get("/one_todo/:id", checking,one_td)
routerTodo.put("/update_todo/:id",checking, put_td)
routerTodo.post("/add_todo", checking,td_post)
routerTodo.delete("/del_todo/:id",checking, delete_td)



module.exports = routerTodo