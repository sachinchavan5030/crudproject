const mongoose = require("mongoose")

module.exports = mongoose.model("login", new mongoose.Schema({
    email: { type: String, required: true },
    password: { type: String, required: true },
    complete: { type: Boolean, default: false }
}, { timestamps: true }))