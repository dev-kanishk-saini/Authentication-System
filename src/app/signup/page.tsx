"use client";

import React, { use , useEffect} from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import toast from 'react-hot-toast';
import { set } from 'mongoose';

export default function SignupPage() {
       const router = useRouter();
       const [user , setUser] = React.useState({
            email : "",
            password : "",  
            username : ""
       });
   
     const buttonDisabled =
    !user.email || !user.password || !user.username;

    const [loading , setLoading] = React.useState(false);


       const Singup = async () => {
         try {
            setLoading(true);
           const response = await axios.post("/api/users/signup",user);
           console.log("Signup response:", response.data);
           router.push("/login");
         } catch (error: any) {
            console.log("Error during signup:", error.message);
            console.log("Error response data:", error.response?.data);
            toast.error(error.message || "Something went wrong while signing up");
         }finally{
            setLoading(false);
         }

       }
  return (
    <div className='flex flex-col items-center justify-center min-h-screen py-2'>
      <h1 className='text-2xl font-bold'>Signup</h1>
      <hr/>

      
    <label htmlFor="username">Username</label>
    <input
      className='p-2 border border-gray-300 rounded-lg mb-4 focus :outline-none focus:border-gray-600'
      type="text"      
      id="username"
      value={user.username}
      onChange={(e) => setUser({ ...user, username: e.target.value })} 
      placeholder='Username' 
    />

       <label htmlFor="email">Email</label>
    <input
      className='p-2 border border-gray-300 rounded-lg mb-4 focus :outline-none focus:border-gray-600'
      type="text"      
      id="email"
      value={user.email}
      onChange={(e) => setUser({ ...user, email: e.target.value })} 
      placeholder='Email' 
    />

       <label htmlFor="password">Password</label>
    <input
      className='p-2 border  border-gray-300 rounded-lg mb-4 focus :outline-none focus:border-gray-600'
      type="password"      
      id="password"
      value={user.password}
      onChange={(e) => setUser({ ...user, password: e.target.value })} 
      placeholder='Password' 
    />

    <button 
    className="bg-blue-500 text-white px-4 py-2 rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
     onClick={Singup}
     disabled={buttonDisabled || loading}>
        {loading ? "Signing up..." : "Signup"}
    </button>

    <Link href="/login" className='text-blue-500 mt-4 hover:underline'>
        Already have an account? Login
    </Link>
    
    </div>
  );
}