const { readUser, createUser, updateUser, deleteUser } = require("../controller/login.controller.js")

const routes = require("express").Router()

routes
    .get("/", readUser)
    .post("/create", createUser)
    .patch("/update/:loginId", updateUser)
    .delete("/delete/:loginId", deleteUser)

module.exports = routes