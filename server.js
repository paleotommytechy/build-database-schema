require("dotenv").config();

// console.log("URI Loaded:");
// console.log(process.env.MONGO_URI);

const connectDB = require("./config/db");

connectDB();