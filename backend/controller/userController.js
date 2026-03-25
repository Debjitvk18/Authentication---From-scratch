import user from '../model/userModel.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const registerUser= async(req,res)=>{
    const {name,email,password}=req.body;
    
    if(!name || !email || !password){
        return res.status(400).json({message:'Please fill all the fields'});
    }

    try {
        const existingUser=await user.findOne({email});
        if(existingUser){
            return res.status(400).json({message:'User already exists'});
        }
       
        const hasedPassword=await bcrypt.hash(password,10);

        const newUser=await user.create({
            name,
            email,
            password:hasedPassword
        });
        res.status(201).json({message:'User registered successfully',user:newUser});

    } catch (error) {
        console.error('Error registering user:', error);
        res.status(500).json({message:'Server error',error:error.message});
    }
}

export const loginUser=async(req,res)=>{
    const {email,password}=req.body;

    if(!email || !password){
        return res.status(400).json({message:'Please fill all the fields'});
    }

    try {
        const findUser=await user.findOne({email});
        if(!findUser){
            res.status(400).json({message:'Invalid email or password'});
            return;
        }

        const isPasswordValid=await bcrypt.compare(password,findUser.password);
        if(!isPasswordValid){
            res.status(400).json({message:'Invalid email or password'});
            return;
        }
       
        const token=jwt.sign({id:findUser._id},process.env.JWT_SECRET,{expiresIn:'1d'});
        res.status(200).json({message:'Login successful',token,user:findUser});

    } catch (error) {
        console.error('Error logging in user:', error);
        res.status(500).json({message:'Server error',error:error.message});
    }
}

export const getUserProfile=async (req,res)=>{

    try{
        const userProfile=await user.findById(req.user).select('-password');

        if(!userProfile){
            return res.status(404).json({message:'User not found'});
        }

        res.status(200).json({sucess:true,user:userProfile});

    }catch(error){
        console.error('Error fetching user profile:', error);
        res.status(500).json({message:'Server error',error:error.message});
    }
}

export const deleteUser=async(req,res)=>{
    try{
        const deleteUser=await user.findByIdAndDelete(req.user);

        if(!deleteUser){
            return res.status(404).json({message:'User not found'});
        }
        res.status(200).json({message:'User deleted successfully'});
    }catch(error){
        console.error('Error deleting user:', error);
        res.status(500).json({message:'Server error',error:error.message});

    }
}

export const updateUser = async(req,res)=>{
    const {name,email,password}=req.body;
    
    try{
        const userToUpdate=await user.findById(req.user);
        if(!userToUpdate){
            return res.status(404).json({message:'User not found'});
        }

        if(name) userToUpdate.name=name;
        if(email) userToUpdate.email=email;
        if(password){
            const hashedPassword=await bcrypt.hash(password,10);
            userToUpdate.password=hashedPassword;
        }

        const updatedUser=await userToUpdate.save();

        res.status(200).json({message:'User updated successfully',user:updatedUser});
    }catch(error){
        console.error('Error updating user:', error);
        res.status(500).json({message:'Server error',error:error.message});
    }


}

export const logoutUser=async (req,res)=>{
    try{
        res.status(200).json({message:'Logout successful'});
    }
    catch(error){
        console.error('Error logging out user:', error);
        res.status(500).json({message:'Server error',error:error.message});
    }
}