const mongoose = require("mongoose");
mongoose.connect(process.env.MONGO_URL);

mongoose.connection.on(
    "connected",()=>{
        console.log("hey bro")
    }
);
mongoose.connection.on("error", (erroe)=>{
    console.log("bahi erroe aa gaya bro ",erroe.message)
});
module.exports = mongoose.connection