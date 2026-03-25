import express from "express";
import userRouter from "./routes/user.route.js";

const app = express();

// Gives the server the ability to pass the JSON request from the client side
app.use(express.json());

// Route Declarations
app.use("/api/v1/users", userRouter);

export default app;