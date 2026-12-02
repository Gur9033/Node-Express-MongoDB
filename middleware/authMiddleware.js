const jwt = require("jsonwebtoken");

exports.protect = (req, res, next) => {
    try
    {
        const authHeader = req.headers.authorization;
        if(!authHeader || !authHeader.startsWith("Bearer"))
        {
            return res.status(401).json({
                message:"No token Provided"
            });
        }
        const token = authHeader.split(" ")[1];
        if(!token)
        {
            return res.status(401).json({
                message:"Invalid token"
            });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user =decoded;
        next();
    }
    catch(error)
    {
        return res.status(401).json({
            message: "Invalid or expired token",
        });
    }
}

exports.authorize = (...roles) => {
    return (req, res, next) => {
        if(!req.user)
        {
            return res.status(401).json({
                message:"Authentication required"
            });
        }
        if(!roles.includes(req.user.role))
        {
            return res.status(403).json({
                message:"Access denied. You are not authorized.",
            });
        }
        next();
    };
};
        