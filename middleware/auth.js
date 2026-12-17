const express = require("express");
const JWT = require("jsonwebtoken");
const user = require("../models/user");
module.exports = (req,res,next)=>{
    try{
        const token = req.header.authorization?.split(" ")[1];
    if(!token){
        return res.status(201).json({message:"No token provide"});

    }
    const decode = JWT.verify(token, process.env.JWT_SECRET);
    res.user = decoded;
    next();
    } catch(err){
        return res.status(404).json({message:"Invalid token", error:err.message})
    }
};