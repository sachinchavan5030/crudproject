const Login = require("../model/Login.js")

exports.createUser = async (req, res) => {
    try {
        await Login.create(req.body)
        res.status(201).json({ message: "login create success", success: true })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: error.message, success: false })
    }
}
exports.readUser = async (req, res) => {
    try {
        const result = await Login.find()
        res.status(200).json(result)
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: error.message, success: false })
    }
}
exports.updateUser = async (req, res) => {
    try {
        const { loginId } = req.params
        await Login.findByIdAndUpdate(loginId, req.body)
        res.status(200).json({ message: "login update success", success: true })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: error.message, success: false })
    }
}
exports.deleteUser = async (req, res) => {
    try {
        const { loginId } = req.params
        await Login.findByIdAndDelete(loginId)
        res.status(200).json({ message: "login delete success", success: true })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: error.message, success: false })
    }
}