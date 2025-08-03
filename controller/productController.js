import mongoose from "mongoose";
import Product from "../models/productModel.js";
import fs from "fs"

export const addProduct = async (req,res)=>{
    try {
        const product = new Product({
          productId: new mongoose.Types.ObjectId(),
          productName: 'Sample Product',
          productPrice: 100,
        }) ;
        await product.save()
        console.log('Product saved successfully',product);
        res.status(200).json(product)
      } catch (error) {
        console.error("Error saving product:", error);
        res.status(500).json({ error: "Internal Server Error" });
      }
};

export const addMultipleProducts = async (req,res)=>{
    try {
        const data = await fs.promises.readFile('./data/product.json', 'utf8');
        const products = JSON.parse(data);
    
        await Product.insertMany(products);
        console.log("Products inserted successfully");
        res.status(200).json({ message: "Multiple products added successfully", products });
      } catch (err) {
        console.error("Error adding multiple products:", err);
        res.status(500).json({ error: "Failed to add multiple products" });
      }
}

export const getAllProducts = async (req,res)=>{
    try {
        const products = await Product.find();
        console.log("Products Fetched:", products);
        
        res.status(200).json(products);
    } catch (error) {
        console.error("Error fetching products:", error);
        res.status(500).json({ error: "Failed to fetch products" });
    }
}