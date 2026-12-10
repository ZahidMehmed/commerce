import SignUp from "../models/SignUp.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const createSignUp = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const createdSignUp = await SignUp.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "SignUp Successfull",
      SignUpForm: {
        name: createdSignUp.name,
        email: createdSignUp.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const createLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await SignUp.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid password",
      });
    }

    // Generate JWT Token
    const token = jwt.sign({ userId: user._id }, "9y4ue89wdh98wq", {
      expiresIn: "1h",
    });

    res.status(200).json({
      message: "Login Successful",
      token: token,
      user: {
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
