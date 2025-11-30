import colors from "colors";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const uri: any = process.env.DATABASE_URI;

const connectDB = async () => {
    const { connection } = await mongoose.connect(uri);
    console.log(colors.green.bold("Database connected"));
    console.log(`MongoDB connected in: ${connection.host}:${connection.port}`);
};

export default connectDB;
