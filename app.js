const express = require("express")
const app = express()
const db = require("./config/mongooseConnnection")
const { createcontroller } = require("./controllers/createcontroller")
const { logincontroller } = require("./controllers/logincontroller")
app.set("view engine", "ejs")
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get("/", function (req, res) {
    res.render("index")
})
app.post("/create",createcontroller )

app.post("/login",logincontroller)

app.listen(3000)