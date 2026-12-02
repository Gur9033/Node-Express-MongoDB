const Product = require("../schemas/productSchema");

exports.createProduct = async (req, res) => {
    try
    {
        const product = await Product.create({
            ...req.body,
            user: req.user.userId,
        });
        res.status(201).json({
            message:"Product created successfully",
            product,
        });
    }
    catch (error) 
    {
        res.status(400).json({
            message: "Error creating product",
            error: error.message,
        });
    }
};

exports.getProducts = async (req, res) => {
    try
    {
        const products = await Product.find().populate("user","name email role");
        res.json(products); 
    }
    catch (error) 
    {
        res.status(500).json({
            message: "Error fetching products",
            error: error.message,
        });
    }
};

exports.getProductById = async (req, res) => {
    try
    {
        const product = await Product.findById(req.params.id).populate("user", "name email role");
        if(!product)
        {
            return res.status(404).json({
                message:"Product not found"
            });
        }
        res.json(product);
    }
    catch(error)
    {
        res.status(400).json({
            message: "Invalid product ID",
            error: error.message,
        });
    }
};

exports.updateProduct = async (req, res) => {
    try
    {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, {new:true, runValidators:true});
        if (!product) 
        {
            return res.status(404).json({
                message: "Product not found",
            });
        }
        res.json({
            message: "Product updated successfully",
            product,
        });
    }
    catch(error)
    {
        res.status(400).json({
            message: "Error updating Product",
            error: error.message,
        });
    }
};

exports.deleteProduct = async (req, res) => {
    try
    {
        const product = await Product.findByIdAndDelete(req.params.id);
        if(!product)
        {
            return res.status(404).json({
                message:"product not found",
            });
        }
        res.json({
            message:"Product deleted successfully",
            product,
        });
    }
    catch(error)
    {
        res.status(400).json({
            message: "Error deleting product",
            error: error.message,
        });
    }
};