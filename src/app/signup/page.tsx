"use client"; //need this for using the states of React
import Link from 'next/link' //page creation 
import React from "react"
import { useRouter } from 'next/navigation'; //router to help routing
import { axios }  from 'axios'


const signup = () => {

  const [user, setUser] = React.useState({
    email:'',
    password:'',
    username:''
  })

  const onSignUp = async ()=>{

  }


  return (
    <div className='flex  flex-col items-center justify-center h-screen w-screen gap-3'>
      <h1 className="font-bold text-5xl pb-5 ">Sign Up</h1>
      <label className='font-bold ' htmlFor="username">Username</label>
      <input className='text-gray-900 bg-white  rounded-md w-35 p-2' 
      type="text"
      id='username'
      value={user.username}
      onChange={(e) =>setUser({...user, username: e.target.value})}
      placeholder='username'
      />

      <label className='font-bold ' htmlFor="email">Email</label>
      <input className='text-gray-900 bg-white rounded-md w-35 p-2' 
      type="text"
      id='email'
      value={user.email}
      onChange={(e) =>setUser({...user, email: e.target.value})}
      placeholder='email'
      />

      <label className='font-bold ' htmlFor="password">Password</label>
      <input className='text-gray-900 bg-white  rounded-md w-35 p-2' 
      type="password"
      id='password'
      value={user.password}
      onChange={(e) =>setUser({...user, password: e.target.value})}
      placeholder='password'
      />

      <button 
      onClick={onSignUp}
      className='h-10 mt-10 mb-10 w-30 cursor-pointer rounded-md bg-red-900 text-white '> 
          Signup here
      </button>

      <Link href='/login'> Login page
      </Link>
    </div>
  )
}

export default signup
