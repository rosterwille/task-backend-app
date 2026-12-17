const mongoose= require("mongoose");

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:[true,"bro what your name"],
        trim:true,
    },
    password:{
        type:String,
        required:[true,"bro entery your password"],
        trim:true,
        minlength:8,
    },
    email:{
        type:String,
        required:[true,"yes bro give to me"],
        lowercase:true,
    },
    phoneNo:{
        type:String,
        required:[true, "pls sir giv your no"],
        trim:true,
       maxlength:10,
    },

});

module.exports = mongoose.model ("user", userSchema);