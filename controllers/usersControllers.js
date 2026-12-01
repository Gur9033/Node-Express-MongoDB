const Users = require("../schemas/usersSchemas");
const bcrypt = require("bcryptjs");

exports.register = async (req, res) => {
    try {
        const {name, email, password} = req.body;
        if(!name || !email || !password) return res.status(400).json({ message: "All fields are required" });
        const existing = await Users.findOne({ email });
        if (existing) return res.status(400).json({ message: "User already exists" });
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await Users.create({ name, email, password: hashedPassword });
        res.status(201).json({message: "User registered successfully", user: {id:user._id, name:user.name, email:user.email}});
    } 
    catch(error){
        res.status(500).json({
            message:"Server error"
        });
    }
};
