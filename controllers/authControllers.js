const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Users = require("../schemas/usersSchemas");

const createToken = (user) => {
    return jwt.sign({
        userId: user._id,
        role: user.role,
    },
    process.env.JWT_SECRET,
    {
        expiresIn: process.env.JWT_EXPIRES_IN || "1d",

    });
};

//REGISTER
exports.register = async (req, res) => {
    try
    {
        const {name, email, password} = req.body;
        if(!name || !email || !password)
        {
            return res.status(400).json({
                message:"Name, email and password are required"
            });
        }
        if(password.length < 6) 
        {
            return res.status(400).json({
                message: "Password must contain at least 6 characters",
            });
        }
        const existingUser = await Users.findOne({
            email: email.toLowerCase(),
        });
        if(existingUser)
        {
            return res.status(409).json({
                message:"User already exists"
            });
        }
        const hashedPassword = await bcrypt.hash(password, 10);

        // Public registration ALWAYS creates a normal user.
        const user = await Users.create({
            name,
            email: email.toLowerCase(),
            password: hashedPassword,
            role: "user",
        });
        return res.status(201).json({
            message:"User registered Successfully",
            user:{
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            }
        });
    }
    catch(error)
    {
        console.error(error);
        return res.status(500).json({
            message: "Registration failed",
            error: error.message,
        });
    }
};

//LOGIN
exports.login = async (req, res) => {
    try
    {
        const {email, password} = req.body;
        if(!email || !password)
        {
            return res.status(400).json({
                message: "Email and password are required",
            });
        }
        const user = await Users.findOne({
            email: email.toLowerCase(),
        });
        if(!user)
        {
            return res.status(401).json({
                message:"Invalid email or password"
            });
        }
        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );
        if(!passwordMatch)
        {
            return res.status(401).json({
                message:"Invalid email or password"
            });
        }
        const token = createToken(user);
        return res.json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    }
    catch(error)
    {
        console.error(error);
        return res.status(500).json({
            message:"Login failed",
            error: error.message
        });
    }
};