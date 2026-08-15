/* eslint-disable no-undef */

import express from "express";
import cors from "cors";
import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

const uri = process.env.MONGO_URI;

const client = new MongoClient(uri);

async function connectDB() {
  try {
    console.log("MONGO_URI exists:", !!process.env.MONGO_URI);

    await client.connect();

    console.log("MongoDB connected successfully");

    const db = client.db("ecommerce");

    console.log("Database connected:", db.databaseName);
  } catch (error) {
    console.log("MongoDB connection failed:", error.message);
  }
}

connectDB();

app.get("/", (req, res) => {
  res.json({
    message: "E-commerce Backend is running!",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
