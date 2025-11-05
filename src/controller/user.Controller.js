// User Controller file: src/controller/user.Controller.js
import User from "../model/user.Model.js";
import { generateToken } from "../utils/jwttoken.util.js";
/**
 * Create a new user
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @return {Object} JSON response with user data and token
 */
export const createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    // Check if user already exists or not
    const existUser = await User.find({ email });
    if (existUser.length > 0) {
      return res.status(400).json({ message: "User already exists" });
    }
    const newUser = new User({
      name,
      email,
      password,
    });
    await newUser.save();
    // Generate JWT token
    const token = generateToken({ id: newUser._id, email: newUser.email });

    return res.status(201).json({
      message: "User created successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      },
      token,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};

// Login Router file: src/route/userRoute.js
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    // Generate JWT token
    const token = generateToken({ id: user._id, email: user.email });
    return res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      token,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};
// logout controller
export const logoutUser = async (req, res) => {
  try {
    // Invalidate the token on client side
    return res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    return res

      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};

// Get Profile Router file: src/route/userRoute.js
export const getProfile = async (req, res) => {
  try {
    // `req.user` is set by auth.middleware.js (protect)
    const user = await User.findById(req.user._id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      success: true,
      message: "User profile fetched successfully",
      user,
    });
  } catch (error) {
    console.error("Profile fetch error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// update profile controller can be added here

export const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // ✅ Update allowed fields
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;

    // ✅ If password is provided, hash and update
    if (req.body.password) {
      const hashedPassword = await bcrypt.hash(req.body.password, 10);
      user.password = hashedPassword;
    }

    const updatedUser = await user.save();

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: {
        id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
      },
    });
  } catch (error) {
    console.error("Profile update error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
