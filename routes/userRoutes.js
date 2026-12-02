const express = require("express");

const router = express.Router();

const {protect, authorize} = require("../middleware/authMiddleware");

//ANY Authenticated user
router.get("/me", protect, (req, res) => {
    res.json({
        message:"Authentication user",
        user: req.user,
    });
});

//Admin only
router.get("/admin", protect, authorize("admin"), (req, res) => {
    res.json({ 
        message:"Welcome Admin",
        user: req.user,
    });
});

module.exports = router;
