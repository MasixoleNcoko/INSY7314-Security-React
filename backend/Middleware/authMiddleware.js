const jwt = require('jsonwebtoken');

// Create blacklist of tokens
const tokenBlacklist = new Set();

const verifyToken = (req, res, next) => {
    // strip header
    const authHeader = req.headers["authorization"]

    // split after space
    const token = authHeader && authHeader.split(" ")[1];

    // if no token, 401 unauthorized
    if (!token) return res.status(401).json({message: "No token"});
    // if token has been logged out
    if (tokenBlacklist.has(token)) return res.status(401).json({message: "Invalid Token"});

    jwt.verify(token, process.env.JWT_SECRET, (err) => {
        if (err) return res.status(403).json({message: "Invalid token"});
        next();
    });
};

const invalidateToken = (token) => {
    tokenBlacklist.add(token);
};

module.exports = {verifyToken, invalidateToken};