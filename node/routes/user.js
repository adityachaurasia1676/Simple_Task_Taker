const express = require("express");
const { getUser, addUser, updateUser, deleteUser, getDataByFilter } = require("../controllers/user");
const userRouter = express.Router();

userRouter.get("/",getUser);
userRouter.post("/",addUser);
userRouter.put("/:id",updateUser);
userRouter.delete("/:id",deleteUser);
userRouter.get("/filters",getDataByFilter);

module.exports=userRouter;