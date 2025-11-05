import app from "./src/App.js";
import connectDB from "./src/config/db.config.js";
const PORT = process.env.PORT || 3000;

try {
  connectDB();
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
} catch (error) {
  console.error("Failed to start server:", error);
}
