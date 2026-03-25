import React, { useEffect } from 'react'
import { getProfile } from '../services/authService'    
import { Link } from 'react-router-dom'
import {useState} from 'react'
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'
const Profile = () => {
    const [user,setUser]=useState(null)
    const navigate = useNavigate();
    const { deleteAccount } = useAuth();

   async function handleDeleteAccount(){

        try {
            await deleteAccount();
            navigate('/register');
        } catch (error) {
           alert('Error deleting account:', error); 
        }
    }

    
    useEffect(()=>{
        const fetchProfile = async () => {
            try {
                const data = await getProfile();
                console.log('Profile data:', data);
                setUser(data.user);
            }catch (error) {
                console.error('Error fetching profile:', error);
            }
        }
        fetchProfile();
    },[]);

  return (
    <div className='flex justify-center items-center'>
       
      <div className='mt-10 '>
         <h1 className='text-3xl font-bold text-center mt-10'>Welcome to your Profile</h1>
          {user && (
            <div className='bg-white shadow-lg w-100 h-50 p-10 rounded-2xl'>
                <p>Name: {user.name}</p>
                <p>Email: {user.email}</p>
                
                <div className='mt-10'> 
                     <Link to='/edit-profile' className='bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded mt-4'>Edit Profile</Link>
                     <button onClick={handleDeleteAccount} className='bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded mt-4 ml-4'>
                        Delete Account
                     </button>
                </div>
               
            </div>
        )}
    </div>
       
    </div>
  )
}

export default Profile