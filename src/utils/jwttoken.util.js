import jwt from "jsonwebtoken";

/**
 * Generate JWT token for a user
 * @param {Object} payload - user info (e.g. { id, email, role })
 * @returns {String} token
 */
export const generateToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || "7d", // Default: 7 days
  });
};

/**
 * Verify JWT token and return decoded payload
 * @param {String} token
 * @returns {Object|null}
 */
export const verifyToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return null;
  }
};
