const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
   title:{
    type:String,
    requried:[true,"pls enter today task"],
    trim:true,
   },
   description:{
    type:String,
    trim:true,
    default:"",
   },
   status:{
    type:String,
    enum:["pending","in-progress","complete"],
    default:"",
   },
   priority:{
    type:String,
    trim:true,
    default:"",
    enum:["low","medium","high"],
   },
 dueDate:{
    type:Date,
 },
 user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"user",
    required: true,
 },
},{timestamps:ture});

module.exports = mongoose.Schema("Task", taskSchema);