const express = require("express");

const router = express.Router();

const {createStudent,getStudents,getStudentById,updateStudent,deleteStudent,} = require("../controllers/studentControllers");

const {protect,authorize} = require("../middleware/authMiddleware");

//Reading student requires login
router.get("/", protect, getStudents);
router.get("/:id", protect, getStudentById);

//Admin-only write operations
router.post("/", protect,authorize("admin"), createStudent);
router.put("/:id", protect,authorize("admin"), updateStudent);
router.delete("/:id", protect,authorize("admin"), deleteStudent);

module.exports = router;



