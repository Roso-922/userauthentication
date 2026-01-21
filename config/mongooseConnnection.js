const mongoose = require("mongoose")
const config = require("config")
const dbgr = require("debug")

mongoose
.connect(`${config.get("MONGO_URI")}/database`)
.then(function(){
    dbgr("connected")
})
.catch(function(err){
    dbgr(err)
})

module.exports = mongoose.connection