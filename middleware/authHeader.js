import jwt from "jsonwebtoken";

const authenticateToken = (req,res,next) =>{
    const token = req.headers['authorization'];
    console.log('Token recieved:', token);

    const secret = token && token.split(' ')[1];
    // Bearer token

    jwt.verify(secret, process.env.JWT_TOKEN_SECRET, (err,user)=>{
        if(err) {
            return res.sendStatus(409); // Forbidden 
        }
        console.log("User authenticated:", user);       
        req.user = user;
        next();
    })
}

export default authenticateToken;