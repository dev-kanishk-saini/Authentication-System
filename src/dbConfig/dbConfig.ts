import mongoose from "mongoose";

export async function connectToDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI!);
    const connection = mongoose.connection;
    connection.on("connected", () => {
      console.log("Connected to MongoDB successfully");
    });

        connection.on("error", (err) => {
       
        console.log("Something went wrong while connecting to MongoDB");
        process.exit(1);
        })
  } catch (error) {
    console.log("Something went wrong while connecting to MongoDB");
    console.error("Error connecting to MongoDB:", error);
  }
}