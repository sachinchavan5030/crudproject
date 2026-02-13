const express = require("express")
require("dotenv").config()
const cors = require("cors")
const mongoose = require("mongoose")
mongoose.connect(process.env.MONGO_URL)

const app = express()
app.use(express.json())
// app.use(cors({ origin: "http://localhost:3000", credentials: true }))
app.use(cors({
    origin: process.env.NODE_ENV === 'production'
        ? 'https://crudproject-client.vercel.app'
        : 'http://localhost:3000',
    credentials: true
}))
app.use("/login", require("./routes/loginUser.routes.js"))
mongoose.connection.once("open", () => {
    console.log("db connected")
    app.listen(process.env.PORT, console.log("server running..."))

})
module.exports = app