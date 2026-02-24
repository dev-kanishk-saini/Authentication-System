"use client";
import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { get } from 'http';
import Link from 'next/dist/client/link';


export default function ProfilePage() {
     const router = useRouter();

     const [data, setData] = React.useState("nothing");


     useEffect(() => {
      getUserData();
     } ,[]);
     const getUserData = async () => {
         try {
              const response = await axios.get("/api/users/me");
              console.log(response.data);
              setData(response.data.data._id);
         } catch (error: any) {
            toast.error(error.message || "Something went wrong while fetching user data");
         }
     }

     const Logout = async () => {
         try {
              const response = await axios.get("/api/users/logout");
              toast.success("Logout successful");
              router.push("/login");
         } catch (error: any) {
                  if (axios.isAxiosError(error)) {
    console.log("Status:", error.response?.status);
    console.log("Message:", error.response?.data?.message);
  } else {
    console.log("Unexpected error:", error);
  }
            toast.error(error.message || "Something went wrong while logging out");
         }
     }
  return (
    <div className='flex flex-col items-center justify-center min-h-screen py-2'>
      <h1>Profile</h1>
      <h2 className='p-1 rounded bg-green-500' >{data === "nothing" ? "nothing" : <Link href={`/profile/${data}`}>{data}</Link>}</h2>
      <hr/>
      <button className='bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors duration-300' onClick={Logout}>
        Logout
      </button>
    </div>
  );
}