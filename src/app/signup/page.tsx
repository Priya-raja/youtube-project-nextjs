
'use client'
import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { axios } from 'axios';

const Signup = () => {

  const [user, setUser] = React.useState({
    name: '',
    email: '',
    password: ''
  })

  const onSignUp = async () => {}
    
  return (
    <div className='flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black width-half mx-auto p-4'>
        <h1>Signup </h1>
        <hr/>
        <label htmlFor="name">Name</label>
        <input type="text" id='name' value={user.name} onChange={(e) => setUser({...user, name: e.target.value})}
         className='border bac border-gray-300 rounded-md p-2 w-full'/>

        <label htmlFor="email">Email</label>
        <input type="email" id='email' value={user.email} onChange={(e) => setUser({...user, email: e.target.value})} 
        className='border border-gray-300 rounded-md p-2 w-full'/>

        <label htmlFor="password">Password</label>
        <input type="password" id='password' value={user.password} onChange={(e) => setUser({...user, password: e.target.value})} 
        className='border border-gray-300 rounded-md p-2 w-full'/>

        <button onClick={onSignUp} className='bg-blue-500 text-white px-4 py-2 rounded-md mt-4'>Sign Up</button>
        <Link href='/login' className='text-blue-500 hover:underline mt-4'>Already have an account? Login</Link>

    </div>    
  )
}

export default Signup