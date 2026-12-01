const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const Users = require("../schemas/usersSchemas");

exports.login = async (req, res) => {
    try 
    {
        const {email, password} = req.body;

        const user = await Users.findOne({ email });

        if(!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }
        const ok = await bcrypt.compare(password, user.password);

        if(!ok) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }
        const token = jwt.sign({userId:user._id, role:user.role },process.env.JWT_SECRET,{ expiresIn:process.env.JWT_EXPIRES_IN ||"1h"});
        res.json({ message:"Login successful", token });
    } 
    catch(error)
    {
        console.log(error);
        res.status(500).json({
            message:"Server error"
        });
    }
};
