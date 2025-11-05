import express from "express";
import { validate } from "../middlewares/validate.middleware.js";
import {
  loginUserSchema,
  registerUserSchema,
} from "../validators/user.validator.js";
import {
  createUser,
  getProfile,
  loginUser,
  logoutUser,
  updateProfile,
} from "../controller/user.Controller.js";
import { protect } from "../middlewares/auth.middleware.js";

// Create a router for user-related routes

const userRouter = express.Router();
//Create User
userRouter.post("/users/register", validate(registerUserSchema), createUser);
// Login Route can be
userRouter.post("/users/login", validate(loginUserSchema), loginUser);

// logout route
userRouter.post("/users/logout", logoutUser);
// Get user profile route (protected)
userRouter.get("/users/profile", protect, getProfile);
// update Profile route can be added here
userRouter.put("/users/profile", protect, updateProfile);
export default userRouter;
