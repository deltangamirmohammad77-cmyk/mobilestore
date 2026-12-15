import mongoose from "mongoose";

export async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error("MONGO_URI is missing in .env");

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log("MongoDB connected");
  } catch (err) {
    if (process.env.NODE_ENV === "production") throw err;

    
    console.warn(
      "Local MongoDB is not running. Starting a temporary database...",
    );
    const { MongoMemoryServer } = await import("mongodb-memory-server");
    const server = await MongoMemoryServer.create();
    await mongoose.connect(server.getUri("nexora"));
    console.log(
      "Temporary MongoDB connected (data is lost when the server stops)",
    );
  }
}
