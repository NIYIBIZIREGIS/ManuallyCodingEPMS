const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    try {
        // Get token from Authorization header - FIXED: headers object, not function
        const token = req.headers['authorization']?.replace('Bearer ', '');
        
        // Check if token exists
        if (!token) {
            return res.status(401).json({ message: "No token provided" }); // FIXED: 401 not 409, fixed staus typo
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // Assign user to request
        req.user = decoded;
        next();
    } catch (error) {
        // Handle specific JWT errors
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ message: "Token expired. Please login again." });
        }
        
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({ message: "Invalid token." });
        }
        
        // Generic error
        return res.status(401).json({ message: "Authentication failed." });
    }
};

module.exports = authMiddleware;