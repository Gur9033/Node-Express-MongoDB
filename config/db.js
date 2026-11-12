const mongoose = require("mongoose");

async function connectDB() {
    try
    {
        await mongoose.connect("mongodb+srv://GURLEEN:unicon@cluster0.zksusf3.mongodb.net/GURLEEN");
        console.log("Connected to MongoDB");
    } catch (err) {
        console.error("Error connecting to MongoDB" , err.message);
        process.exit(1);
    }
}

module.exports = connectDB;