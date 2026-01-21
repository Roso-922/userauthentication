const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")
const usermodel = require("../models/usermodel")

module.exports.logincontroller = async function(req,res){
    let{email,password} = req.body
    const useremail = await usermodel.findOne({email})
    if(!useremail) return res.send("email not registered")
        bcrypt.compare(password,useremail.password,function(err,result){
     if(result) return res.render("login")
        else{
        res.send("wrong password")
    }

        })

}