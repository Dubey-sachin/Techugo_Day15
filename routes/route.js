const passport = require("passport");
const express =require("express");
const jwt = require("jsonwebtoken");
const router=express.Router();

// 1. API for Postman → returns login URL
router.get("/url", (req, res) => {
  const url =
    "https://accounts.google.com/o/oauth2/v2/auth?" +
    new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID,
      redirect_uri: process.env.GOOGLE_CALLBACK_URL,
      response_type: "code",
      scope: "profile email",
    }).toString();
 
  res.json({ url });
});
 
// 2. Redirect to Google
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"],prompt:"select_account" })
);
 
// 3. Callback
router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  (req, res) => {
    const user = req.user;
 
    // Generate JWT
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email[0].value,
        name: user.displayName,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );
 
    // Send token in browser
    res.send(
      `<h2>Login Successful</h2>
      <p>Your Token:</p>
      <textarea rows="10" cols="80">${token}</textarea>`
    );
  }
);

module.exports= router;