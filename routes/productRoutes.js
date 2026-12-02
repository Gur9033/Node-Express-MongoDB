const express = require("express");

const router = express.Router();

const {createProduct,getProducts,getProductById,updateProduct,deleteProduct,} = require("../controllers/productControllers");

const {protect,authorize,} = require("../middleware/authMiddleware");

router.get("/", getProducts);
router.get("/:id", getProductById);

router.post("/" , protect,authorize("admin"), createProduct);
router.put("/:id" , protect,authorize("admin"), updateProduct);
router.delete("/:id" , protect,authorize("admin"), deleteProduct);

module.exports = router;