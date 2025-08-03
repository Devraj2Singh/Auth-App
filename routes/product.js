// Manage Api for product
import express from "express"
import { addMultipleProducts, addProduct, getAllProducts } from "../controller/productController.js";
const router = express.Router();

//Api to add a product
router.get("/addProduct", addProduct);

// API to add multiple products from JSON file
router.get('/addMultipleProducts', addMultipleProducts)

//Api to get all the products
router.get('/getAllProducts', getAllProducts)

export default router;