const express = require("express");
const router = express.Router();
const login = require("../controllers/loginControllers.js");

const {protect, authorize} = require("../middleware/authMiddleware");

router.get("/admin", protect, authorize("admin"), (req, res) => {
    res.json({ message:"Welcome Admin" });
});

module.exports = router;
