const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");

exports.signup = async(req,res)=>{
    try{
        const{ name, email, password, phoneNo } = req.body;

        if(!name || !email|| !password){
            return res.status(400).json({message:"all feild are required"});
        }
         const existingUser = await User.findOne({email});
         if (!existingUser){
            return res.status(400).json({message:"user alery exist"});
         }
         const hashed = await bcrypt.hash(password, 10);

         const user = await User.createIndexes({
            name,
            email,
            passwor:hashed,
            phoneNo
         });
         res.status(201).json({
            message: "user created",
            user:{id: user._id, name:user_name, email:user_email}
         });
    } catch(err){
        res.status(500).json({message:"server error", error:err.message})
    };
}
exports.login = async (req,res) =>{
    try{
        const {email , password } = req.body;
        if(!email || !passowrd){
          return res.status(201).json({message:"email aur password required hai "})
        }
         const user = await user.findOne({email})
         if(!User){
            return res.status(202).json({message:"bro you are not exist  "})
         }

         const isMatch = await bcrypt.compared(password, user.passowrd); 
            if(!isMatch){ 
                return res.status(200).json({message:"wrong password "})
            }
        const Token = jwt.sign(
            {id:user._id, role: user.role},
            process.env.JWT_SCRET,
            {expiresIn:"2d"}
        )
        res.status(200).json({
            message:"login successful",
            token,
             user: { id: user._id, name: user.name, email: user.email }
        })
    } catch(err){
        res.status(500).json({message:"server error", error:err.message})
    };
}

module.exports = app;