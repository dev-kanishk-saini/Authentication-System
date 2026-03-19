"use client";

import React,{ useEffect , useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-hot-toast";
import Link from "next/link";
import { set } from "mongoose";

export default function VerifyEmailPage() {
    const [token , setToken] = useState("");
    const [newpassword ,setNewpassword] = useState("");
     const [confirmpassword ,setConfirmpassword] = useState("");
    const [reset,setReset] = useState(false);
    const [error , setError] = useState(false);

    const resetpassword = async() =>{
        if(newpassword !== confirmpassword){
            
            toast.error("New password and Confirm password should be same.");
            return;
        }
        try {
            const response = await axios.post("/api/users/resetpassword", { token , newpassword});
            setReset(true);
            toast.success("Password reset successfully");
            console.log("Password reset successfully:", response.data);
        } catch (error : any) {
            setError(true);
            console.log("Error in resetting User Password:", error.message);

        }
    };

    useEffect(() => {
        const urlToken = window.location.search.split("=")[1];
        setToken(urlToken || "");
    }, []);   




    

    return(
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
               <h1 className="text-4xl">Reset Password.</h1>
               <h2 className="bg-orange-500 text-black">
                {token ? `${token}`:"no token"}
               </h2>
               {reset ? (
                <div>
                   
                    <Link href="/login">
                       Login
                      
                    </Link>
                </div>
               ) : (
                <div>
                    <label htmlFor="password">New Password</label>
    <input
      className='p-2 border  border-gray-300 rounded-lg mb-4 focus :outline-none focus:border-gray-600'
      type="password"      
      id="password"
      value={newpassword}
      onChange={(e) => setNewpassword(  e.target.value )} 
      placeholder='Set New Password' 
    />
    <label htmlFor="password">Confirm Password</label>
    <input
      className='p-2 border  border-gray-300 rounded-lg mb-4 focus :outline-none focus:border-gray-600'
      type="password"      
      id="password"
      value={confirmpassword}
      onChange={(e) => setConfirmpassword(e.target.value )} 
      placeholder='Set Confirm Password' 
    />
                    <button onClick={resetpassword}>Reset Password.</button>
                </div>
               )}
               {error && (
                <div>
                    <h2 className="text-2xl bg-red-500 text-black">Error !</h2>
                </div>
               )}
        </div>
    )
}