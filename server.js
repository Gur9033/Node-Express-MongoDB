/*const express = require("express");
const connectDB = require("./config/db");
const Product = require("./schemas/productSchema");
const User = require("./schemas/userSchema");
const server = express();

connectDB();
server.use(express.json());

//READ - read product
server.get("/" , (req, res) => {
    res.send("Server is running !")
});

//POST - Create Student
server.post("/products" , async (req, res) => {
    try
    {
        const product = await Product.create(req.body);

        res.status(201).json({
            message:"Product created successfully",
            product: product
        });
    } catch(error)
    {
        res.status(400).json({
            message:"Error creating product",
            error: error.message
        });
    }
});

//READ
server.get("/products" , async (req, res) => {
    try
    {
        const products = await Product.find();
        res.json(products);
    }
    catch(err)
    {
        res.status(500).json({message: err.message});
    }
});

//READ BY ID
server.get("/products/:id" , async (req, res) => {
    try
    {
        const productById = await Product.findById(req.params.id).populate("user");
        if(!productById)
        {
            return res.status(400).json({message: "Product not found"});
        }
        res.json(productById);
    } catch(err)
    {
        res.status(500).json({message: err.message});
    }
});

//UPDATE
server.put("/products/:id" , async (req, res) => {
    try
    {
        const updateProduct = await Product.findByIdAndUpdate(req.params.id , req.body , {new:true , runValidators:true});
        if(!updateProduct)
        {
            return res.status(400).json({message: "Product not found"});
        }
        res.json({
            message:"Product updated successfully",
            updateProduct: updateProduct
        });
    } catch(err)
    {
        res.status(500).json({message: err.message});
    }
});

//DELETE
server.delete("/products/:id" , async (req, res) => {
    try
    {
        const product = await Product.findByIdAndDelete(req.params.id);
        if(!product)
        {
            return res.status(404).json({
                message:"Product not found"
            });
        }
        res.json({
            message:"Product deleted successfully",
            product
        });
    } catch (error)
    {
        res.status(400).json({
            message:"Error deleting product",
            error: error.message
        });
    }
});

//create - create users
server.post("/users" , async (req, res) => {
    try
    {
        const user = await User.create(req.body);

        res.status(201).json({
            message:"User created successfully",
            user: user
        });
    } catch(error)
    {
        res.status(400).json({
            message:"Error creating user",
            error: error.message
        });
    }
});

//GET - user with product details
server.get("/products/:id" , async (req, res) => {
    try
    {
        const productById = await Product.findById(req.params.id).populate("User");
        if(!productById)
        {
            return res.status(400).json({message: "Product not found"});
        }
        res.json(productById);
    } catch(err)
    {
        res.status(500).json({message: err.message});
    }
})

server.listen(3000 , () => {
    console.log("Server running at localhost://3000 post");
});*/


const dotenv = require("dotenv");

dotenv.config();

const app = require("./app");

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});