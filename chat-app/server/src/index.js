// Starts the express server.

import dotenv from "dotenv";
import connectDB from "./config/database.js";
import app from "./app.js";

// Define the dotenv configuration. Defines where the environment variables should comes from.
dotenv.config({
    path: './.env'
});

const startServer = async () => {
    try {
        await connectDB();

        app.on("error", (error) => {
            console.log("ERROR", error);

            throw error;
        });

        app.listen(process.env.PORT || 8080, () => {
            console.log(`Server is running on port: ${process.env.PORT}`)
        })
    } catch (error) {
        console.log("MongoDB connection failed: ", error) ;
    }
}

startServer();