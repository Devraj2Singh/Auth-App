import express, { json } from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import userRoutes from './routes/user.js';
import productRoutes from "./routes/product.js";

const app = express();

app.use(express.json());
app.use(express.static('public'));

dotenv.config()

const PORT = process.env.PORT || 7000

app.listen(PORT, async()=>{
  console.log(`Server is running on Port: ${PORT}`);
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("DataBase Connected Successfully!");
  } catch (error) {
    console.log("Error: ",error.message);
  }
});

app.get("/", (req, res) => {
    res.sendFile("index.html", { root: "public" });
  });


app.use('/api/users',userRoutes);
app.use('/products', productRoutes);

