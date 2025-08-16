import mongoose from "mongoose";

export const connectDB = async() => {
    try {
        await mongoose.connect(process.env.DB_URI)
        console.log("Database is connected successfully");
    } catch (error) {
        console.log("Error in connecting the database: ", error);
        process.exit(1);
    }
}