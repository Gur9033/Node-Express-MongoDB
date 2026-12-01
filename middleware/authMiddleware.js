const jwt = require("jsonwebtoken");

exports.protect = (req, res, next) => {
    try
    {
        const header = req.headers.authorization;
        if(!header) return res.status(401).json({message:"No token provided"});
        const token = header.split(" ")[1];
        if(!token) return res.status(401).json({message:"Invalid token"});
        const decoded = jwt.verify(token , process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }catch(error){
        res.status(500).json({
            message:"Invalid or expired token"
        });
    }
};


// Authorization middleware
exports.authorize = (role) => {
    return (req, res, next) => {

        if (!req.user || req.user.role !== role) {
            return res.status(403).json({
                message: "Access denied. You are not authorized."
            });
        }

        next();
    };
};