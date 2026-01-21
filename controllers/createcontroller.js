const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")
const usermodel = require("../models/usermodel")



module.exports.createcontroller = async function (req, res) {

    try {
        let { name, email, password } = req.body
        let existemail = await usermodel.findOne({ email })
        if (existemail) return res.send("you already have an account")

        bcrypt.genSalt(10, function (err, salt) {
            bcrypt.hash(password, salt, async function (err, hash) {
                if (err) return res.send(err)
                else {
                    const user = await usermodel.create({
                        name,
                        email,
                        password: hash
                    })
                    const token = jwt.sign({ email: email, id: user._id }, "hjdhklfmr")
                    res.cookie("token", token)
                    res.send("user created")
                }
            })
        })

    }
    catch (error) {
        res.send(error)
    }
}

