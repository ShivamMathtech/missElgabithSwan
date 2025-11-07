export const adminMiddleware = (req, res, next) => {
  try {
    // User must already be authenticated via authMiddleware
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized - No user information found",
      });
    }

    // Check if user has admin role
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied - Admins only",
      });
    }

    // Proceed if admin
    next();
  } catch (error) {
    console.error("Admin middleware error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error in admin middleware",
    });
  }
};
