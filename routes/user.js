// routes/user.js
import express from 'express';
import User from '../models/userModel.js';
import  bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from "dotenv";
import authenticateToken from '../middleware/authHeader.js';

const router = express.Router();

dotenv.config()

//User Register
router.post('/register', async(req, res) => {
    try {
        const {username,email,password} = req.body;

        // 1.Check if the User is the Valid User!

        const userExists = await User.findOne({email: email});

        if(userExists){
            return res.status(409).json({
                success: false,
                message: "User already exists",
              });
        }
        // validation
        if (!username || !email || !password) {
            return res.status(400).json({ success: false, message: "All fields are required" });
          }
          

        //2. encrypt the password
        const hashedPassword = await bcrypt.hash(password, 12);
        
        //3. save the New User
        const newUser = new User({username,email,password:hashedPassword});

        const savedUser = await newUser.save()

        console.log("User registered:" ,savedUser);

        res.status(201).json({success: true,
            message: "User registered successfully",
            user: {
              id: savedUser._id,
              username: savedUser.username,
              email: savedUser.email,
            },})
        
    } catch (error) {
        console.log("Error:", error.message);
        res.status(500).json({ error: "User registration failed" });
    }
});

//User Login
router.post('/login', async (req,res)=>{

try {
    const {email, password} = req.body;
    
    if(!email || !password) {
        return res.status(400).json({message: 'Please fill all the fields!'})
    }
    //1. Check if the user exists 
    const user = await User.findOne({email: email});
    
    if(!user) {
        return res.status(400).json({message: 'User does not exist!'});
        //reroute it to the register page
    }
    
       const match = await bcrypt.compare(password, user.password)
       if(!match){
        return res.status(400).json({message: 'Invalid Credentials!'})
       };
    
    
    //2. Generate a JWT token
    const token = jwt.sign(
        {id: user._id,username: user.username, email: user.email},
        process.env.JWT_TOKEN_SECRET,
        {expiresIn: '1h'}
    )
    
    res.status(200).json({
        success: true,
        message: 'Login Successful!',
        token,
        user: {
          id: user._id,
          username: user.username,
          email: user.email
        }
      });
} catch (error) {
    console.log('Login Error:', error.message);
    res.status(500).json({ message: 'Server error during login' });
}
});

router.get("/profile", authenticateToken, (req, res) => {
    const user = req.user;
    res.status(200).json({
      id: user.id,
      username: user.username,
      email: user.email
    });
    console.log(token);
    
  });

// function authenticateToken(req,res,next){
//     const token = req.headers['authorization'];
//     console.log('Token recieved:', token);

//     const secret = token && token.split(' ')[1];
//     // Bearer token

//     jwt.verify(secret, process.env.JWT_TOKEN_SECRET, (err,user)=>{
//         if(err) {
//             return res.sendStatus(409); // Forbidden 
//         }
//         console.log("User authenticated:", user);       
//         req.user = user;
//         next();
//     })
// }



export default router;