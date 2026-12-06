const jwt = require("jsonwebtoken");
const User = require("../models/User")
const bcrypt = require("bcryptjs")

const generateOTP = require("../utils/generateOTP")
const sendEmail = require("../services/emailService")

// Signup Controller
const signup = async (req, res) => {

  try {

    const { name, email: submittedEmail, password } = req.body;
    const normalizedName = typeof name === "string" ? name.trim() : "";
    const email = typeof submittedEmail === "string" ? submittedEmail.trim().toLowerCase() : "";

    if (!normalizedName || !email || typeof password !== "string" || password.length < 8) {
      return res.status(400).json({ message: "Enter your name, a valid email, and a password with at least 8 characters." });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser?.verified) {
      return res.status(409).json({ message: "An account with this email already exists. Please log in." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const otp = generateOTP();
    const user = existingUser || new User({ email });
    user.name = normalizedName;
    user.password = hashedPassword;
    user.verified = false;
    user.otp = otp;
    user.otpExpires = new Date(Date.now() + 5 * 60 * 1000);
    await user.save();

    const html = `
      <h2>MentorMind Email Verification</h2>
      <p>Your OTP code is:</p>
      <h1>${otp}</h1>
      <p>This OTP expires in 5 minutes.</p>
    `

    await sendEmail(email, "MentorMind OTP Verification", html);

    res.status(200).json({
      message: "Account created. Check your email for the verification code.",
      email,
    })

  } catch (error) {

    console.error("Signup failed:", error.message);
    res.status(500).json({
      message: error.message?.includes("SMTP_EMAIL")
        ? error.message
        : "Could not create the account or send the verification email. Check the server configuration and try again.",
    })

  }

}


// Verify OTP Controller
const verifyOTP = async (req, res) => {

  try {

    const submittedEmail = req.body.email;
    const email = typeof submittedEmail === "string" ? submittedEmail.trim().toLowerCase() : "";
    const otp = typeof req.body.otp === "string" ? req.body.otp.trim() : String(req.body.otp || "");

    if (!email || !/^\d{6}$/.test(otp)) {
      return res.status(400).json({ message: "Enter a valid email address and 6-digit code." });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    if (!user.otp) {
      return res.status(400).json({
        message: "No OTP found. Please signup again."
      });
    }

    if (!user.otpExpires || user.otpExpires.getTime() < Date.now()) {
      return res.status(400).json({
        message: "That code has expired. Please sign up again to receive a new one."
      });
    }

    if (String(user.otp) !== otp) {
      return res.status(400).json({
        message: "Invalid OTP"
      });
    }

    user.verified = true;
    user.otp = null;
    user.otpExpires = null;

    await user.save();

    res.json({
      message: "Email verified successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: "OTP verification failed",
      error: error.message
    });

  }

};

// Login Controller
const login = async (req, res) => {

  try {

    const { password } = req.body;
    const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";

    const user = await User.findOne({ email })

    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    if (!user.verified) {
      return res.status(400).json({ message: "Please verify your email first" })
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" })
    }

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    )

    res.json({
      message: "Login successful",
      token: token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    })

  } catch (error) {

    res.status(500).json({
      message: "Login failed",
      error: error.message
    })

  }

}
// Export controllers
module.exports = {
  signup,
  verifyOTP,
  login
}
