require("dotenv").config();
const express = require("express");
const passport = require("passport");
const jwt = require("jsonwebtoken");
const router=require('./routes/route.js')
const connectDb=require('./confiq/db.js')


require('./confiq/oauthConfiq')
const app = express();




app.use(passport.initialize());
app.use('/auth',router);

const startServer = async () => {
  try {
    await connectDb();

    app.listen(3000, () =>
      console.log("Server running on port 3000")
    );
  } catch (err) {
    console.log("DB connection failed:", err.message);
  }
};

startServer();
 

 
