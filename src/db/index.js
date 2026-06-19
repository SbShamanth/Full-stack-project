import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);

        console.log("Connected to database");
    } catch (error) {
        console.log("Error in connecting database:", error);
         process.exit(1);
    }
};

export  default connectDB