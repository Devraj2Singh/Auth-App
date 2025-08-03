import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    // productId: {
    //     type: mongoose.Schema.Types.ObjectId,
    //     required: true,
    // },
    name: {
        type:String
    },
    price:{
        type: Number,
        require:true
    },
    description: {
        type: String,
        default: "No description available"
    },
    imgUrl: {
        type: String,
    }
})

const Product = mongoose.model("Product", productSchema);

export default Product;