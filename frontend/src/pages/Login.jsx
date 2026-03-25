import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
const Login = () => {
   const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()
    const { login } = useAuth()

    async function handleSubmit(e) {
        e.preventDefault();
        setError('')
        setLoading(true)

        try {
           await login(email, password)
            navigate('/profile')
        } catch (error) {
          setError(error.message || 'Login failed')
        } finally {
            setLoading(false)
        }
    }

  return (
    <div>
 

<div className="flex flex-col justify-center px-6 py-12  bg-white">
  <div className="sm:mx-auto sm:w-full sm:max-w-sm">
    <img src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500" alt="Your Company" className="mx-auto h-10 w-auto" />
    <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">Sign in to your account</h2>
  </div>

  <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm border-2 border-gray-300 p-6 rounded-lg">
    <form  className="space-y-6" onSubmit={handleSubmit}>
 
      <div>
        <label  className="block text-sm/6 font-medium ">Email address</label>
        <div className="mt-2">
          <input id="email" type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-black outline-2 -outline-offset-1 outline-yellow-300 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label  className="block text-sm/6 font-medium ">Password</label>
         
        </div>
        <div className="mt-2">
          <input id="password" type="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)}  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-black outline-2 -outline-offset-1 outline-yellow-300   placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
        </div>
      </div>
      {
        error && <div className="text-red-500 text-sm">{error}</div>
      }

      <div>
        <button type="submit" disabled={loading} className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
      </div>
    </form>

  </div>
</div>

    </div>
  )
}

export default Login