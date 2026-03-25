import React from 'react'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
const Navbar = () => {
    const { token, user, logout } = useAuth();
    const handleLogout = () => {
        logout();
        window.location.href = '/login';
    }


  return (
    <section>
        <nav className='    bg-zinc-800 w-full h-20 flex items-center justify-end gap-20 px-10 font-xl'>
            <div className='bg-yellow-300 h-10 w-20 flex items-center justify-around rounded-2xl'>
            <Link to='/'>Home</Link>
            </div>
            
           <div className='bg-zinc-800 w-full h-20 flex items-center justify-end gap-20 px-10 font-xl'>
            {!token?(
                <>
                    <div className='bg-blue-700 h-10 w-20 flex items-center justify-center rounded-2xl'>
            
            <Link to='/login'>Login</Link>
           </div>
           <div className='bg-green-700 h-10 w-20 flex items-center justify-center rounded-2xl'>
            <Link to='/register'>Register</Link>
           </div>
                </>
            ):(
                <>
                    <Link to='/profile' className='text-white mr-4'>
                        Welcome, {user?.name || 'User'}
                    </Link>
                    <button onClick={handleLogout} className='bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded'>
                        Logout
                    </button>
                </>
            )}
          
        </div>
        </nav>
        
    </section>
  )
}

export default Navbar