"use client";

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import  axios  from 'axios';
import toast from 'react-hot-toast';
import { sendEmail } from '@/helpers/mailer';
import { Toaster } from 'react-hot-toast';

export default function LoginPage() {
       const router = useRouter();
       const [user , setUser] = React.useState({
            email : "",
            password : "",  
            
       });

       const buttonDisabled = !user.email || !user.password;
       const [loading , setLoading] = React.useState(false);

       const Login = async () => {
          try {
                 setLoading(true);
                 const response = await axios.post("/api/users/login",user);
                 console.log("Login response:", response.data);
                 router.push("/profile");
          } catch (error:any) {
            if (axios.isAxiosError(error)) {
    console.log("Status:", error.response?.status);
    console.log("Message:", error.response?.data?.message);
  } else {
    console.log("Unexpected error:", error);
  }
            toast.error(error.message || "Something went wrong while logging in");
          }finally{
            setLoading(false);
          }
       }
       

       const resetpass = async () => {
  try {
    if (!user.email) {
      toast.error("Please enter your email");
      return;
    }

    await axios.post("/api/users/forgot-password", {
      email: user.email,
    });

    toast.success("If the email exists, a reset link has been sent.");

  } catch (error: any) {
    toast.error("Something went wrong");
  }
};

  return (
    <div className='flex flex-col items-center justify-center min-h-screen py-2'>
      <h1 className='text-2xl font-bold'>Login</h1>
      <hr/>

      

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
    onClick={Login}
    disabled={buttonDisabled || loading}>
        {loading ? "Logging in..." : "Login"}
    </button>

    <Link href="/signup" className='text-blue-500 mt-4 hover:underline'>
        Don't have an account? Signup
    </Link>

    <button className='text-purple-500 text-sm' onClick={resetpass}>
      Reset password
    </button>
    
    </div>
  );
}