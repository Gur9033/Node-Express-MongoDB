const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const studentRoutes = require("./routes/studentRoutes");
const productRoutes = require("./routes/productRoutes");

dotenv.config();

const app = express();

connectDB();

app.use(express.json());

//Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/products", productRoutes);

//Home
app.get("/", (req, res) => {
    res.json({
        message:"Node + Express + MongoDB API is running",
    })
});

/*//POST - Create Student
app.post("/students" , async (req, res) => {
    try
    {
        const student = await Student.create(req.body);

        res.status(201).json({
            message:"Student created successfully",
            student: student
        });
    } catch(error)
    {
        res.status(400).json({
            message:"Error creating student",
            error: error.message
        });
    }
});

//READ 
app.get("/students" , async (req, res) => {
    try
    {
        const students = await Student.find();
        res.json(students);
    } catch(err)
    {
        res.status(500).json({message: err.message});
    }
});

//READ BY ID
app.get("/students/:id" , async (req, res) => {
    try
    {
        const studentById = await Student.findById(req.params.id);
        if(!studentById)
        {
            return res.status(404).json({message: "Student not found"});
        }
        res.json(studentById);
    } catch(err)
    {
        res.status(500).json({message: err.message});
    }
});

//UPDATE
app.put("/students/:id" , async (req, res) => {
    try
    {
    const updateStudent = await Student.findByIdAndUpdate(req.params.id, req.body , {new:true, runValidators:true});
    if(!updateStudent){
        return res.status(404).json({message:"Student not found"});
    }
    res.json({
        message:"Student updated successfully",
        updateStudent: updateStudent
    });
    } catch(err)
    {
        res.status(500).json({message: err.message});
    }
});

//DELETE
app.delete("/students/:id", async (req, res) => {
    try
    {
        const student = await Student.findByIdAndDelete(req.params.id);
        if(!student)
        {
            return res.status(404).json({
                message:"Student not found"
            });
        }
        res.json({
            message:"Student deleted successfully",
            student
        });
    } catch(error)
    {
        res.status(400).json({
            message:"Error deleting student",
            error: error.message
        });
    }
});

*/
// 404 handler
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found",
    });
});

module.exports = app;

/*// Start server after DB connection
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});*/