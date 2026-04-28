import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.DB_URL);
        console.log("Database connected on host: ", conn.connection.host);
    } catch (error) {
        console.log("Error from DB coonection: ", error);
    }
}