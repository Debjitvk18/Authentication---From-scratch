import React from 'react'
import { updateProfile } from '../services/authService'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

const EditProfile = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [name, setName] = useState(user?.name || '');
    const [email, setEmail] = useState(user?.email || '');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    async function handleSubmit(e){
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            await updateProfile(name, email, password);
            setSuccess('Profile updated successfully');
            
            navigate('/profile');
        } catch (error) {
            setError('Failed to update profile');
        }
    }


  return (
    <div className='flex justify-center items-center'>
      <div className='bg-white w-100 h-50 p-10 rounded-2xl'>
        <h1 className='text-3xl font-bold text-center mt-10'>Edit Profile</h1>
        <form onSubmit={handleSubmit} className='mt-10'>
          <div className='mb-4'>
            <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='name'>
              Name
            </label>
            <input
              type='text'
              id='name'
              value={name}
              onChange={(e) => setName(e.target.value)}
              className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
            />
          </div>
          <div className='mb-4'>
            <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='email'>
              Email
            </label>
            <input
              type='email'
              id='email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
            />
          </div>
          <div className='mb-4'>
            <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='password'>
              Password
            </label>
            <input
              type='password'
              id='password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
            />
          </div>
          {error && (
            <div className='bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative' role='alert'>
              <span className='block sm:inline'>{error}</span>
            </div>
          )}
          {success && (
            <div className='bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative' role='alert'>
              <span className='block sm:inline'>{success}</span>
            </div>
          )}
          <button
            type='submit'
            className='bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded mt-4'
          >
            Update Profile
          </button>
        </form>
      </div>
    </div>
  )
}

export default EditProfile