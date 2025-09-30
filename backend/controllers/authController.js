const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const {invalidateToken} = require('../Middleware/authMiddleware.js');
const User = require('../Models/userModel.js');
require('dotenv').configure

const generateJwt = (username) => {
    return jwt.User
}

const register = async (req, res) => {
    const { username, password } = req.body;
    // pull required information
    const exists = await User.findOne({username: username})
    // if it is, say no
    if (exists) return res.status(400).json({message: "User already exists"});
    // if not, lets hash their password
    const hashedPassword = bcrypt.hash(password, 10);
    try{
       await User.create({username: username, password: hashedPassword});
    }catch(e){
        res.status(500).json({error: e.message});
    }
};

const login = async (req, res) => {
    const {username, password} = req.body;
    const exists = User.findOne({username: username});
    if(!exists) return res.status(400).json({message: "Invalid credentials."});
    const matching = await bcrypt.compare(password, exists.password);
    // if no match, NO
    if(!matching) return res.status(400).json({message: "Invalid credentials"});
    // generate token and log em in
    res.status(200).json({token: generateJwt(username)});
};

const logout = async (req, res) => {
    // strip header
    const authHeader = req.headers['authorization'];
    // grab token
    const token = authHeader.split(" ")[1];
    // check if there is token, then curse user if not
    if(!token) return res.status(400).json({message: "Log In before logging out LOSER!"});
    // invalidate token
    invalidateToken(token);
    // log em out
    res.status(200).json({message: "Logged out successfully"});
};

module.exports = {register, login, logout};