import jwt from 'jsonwebtoken';

export const authMiddleware=async(req,resizeBy,next)=>{
    try{
        let token;

        if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')){
            token=req.headers.authorization.split(' ')[1];
        }
        if(!token){
            return res.status(401).json({message:'No token, authorization denied'});
        }

        const decoded=jwt.verify(token,process.env.JWT_SECRET);

        req.user=decoded.id;
        next();

    }
    catch(error){
        console.error('Error in auth middleware:', error);
        res.status(401).json({message:'Token is not valid'});
    }
}