import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import userRouter from "./route/userRoute.js";
import router from "./route/produt.route.js";

dotenv.config();

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.get("/", (req, res) => {
  res.send("Hello, World!");
});
// Additional route imports can be added here
app.use("/api/v1", userRouter);
app.use("/api/v1/products", router);

export default app;
