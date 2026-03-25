import express from 'express';
import authRoutes from './routes/authRoutes.js';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';

dotenv.config();
const app=express();
app.use(cors({
     origin:'http://localhost:5173',
     methods:['GET','POST','PUT','DELETE'],
     credentials:true
}));
app.use(express.json());
app.use('/api/auth',authRoutes);

const PORT=process.env.PORT || 3000;

mongoose
.connect(process.env.MONGO_URI)
.then(()=>{
    console.log('Connected to MongoDB');
})
.catch((error)=>{
    console.error('Error connecting to MongoDB:', error);
});


app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})