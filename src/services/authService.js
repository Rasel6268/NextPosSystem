const { connectDB } = require("@/lib/db");
const User = require("@/models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


const RegisterUser = async (data) => {
  try {
    await connectDB();
    const { email, password, ...rest } = data;
    const exit = await User.findOne({ email });
    if (exit) {
      return {
        status: 409,
        message: "User already exists",
      };
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      email,
      password: hashedPassword,
      ...rest,
    });
    return {
      status: 201,
      message: "User created successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  } catch (error) {
    return {
      status: 500,
      message: error.message,
    };
  }
};

const LoginUser = async (email, password) => {
  try {
    await connectDB();

    const user = await User.findOne({ email });

    if (!user) {
      return {
        status: 404,
        message: "User not found",
      };
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);

    if (!isPasswordMatch) {
      return {
        status: 401,
        message: "Invalid credentials",
      };
    }

    const token = jwt.sign(
      {
        userId: user._id,
        userEmail: user.email,
        userRole: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    return {
      status: 200,
      message: "Login successful!",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };

  } catch (error) {
    console.error("Login Error:", error);

    return {
      status: 500,
      message: "Internal Server Error",
    };
  }
};

module.exports = {
  RegisterUser,
  LoginUser,
};
