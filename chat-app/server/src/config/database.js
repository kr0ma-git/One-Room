// Connect backend to the database.

import mongoose from "mongoose";

const connectDB = async () => {
     try {
         const connectInstance = await mongoose.connect(`${process.env.MONGO_URI}`)
         console.log(`\n MongoDB Connection Successful: ${connectInstance.connection.host}`);
     } catch (error) {
         console.log("MongoDB Connection Error: ", error) ;
         process.exit(1);
     }
}

export default connectDB;