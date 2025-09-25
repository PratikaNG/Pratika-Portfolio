"use client"
import React,{FormEvent, useState} from "react";
import { TypewriterEffectSmooth } from "@/components/ui/typewriter-effect";
function Page() {
    
     const Successwords = [
    
    
    {
      text: "Thank you",
      className: "text-blue-500 dark:text-blue-500",
    },
    {
      text: "for visiting.",
    },
  ];
     
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-12 pt-36 relative">
        {/* <div className="max-w-2xl mx-auto p-4 relative z-10">
        
        <h1 className="text-lg md:text-7xl text-center font-sans font-bold mb-8 text-white">
          Contact Details
        </h1>
         
        
        <TypewriterEffectSmooth words={Successwords} /> 

        <p className="text-center text-xs pt-2">© 2025 All rights reserved.</p>
        </div> */}

        <div className='max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4 sm:px-8'>
         
        <div>
           <h1 className="text-lg md:text-7xl text-center font-sans font-bold mb-8 text-white">
          Contact 
        </h1>
          {/* <h2 className="text-white text-lg font-semibold mb-4">Contact Us</h2> */}
          <p>Karnataka, India</p>
          <p>Bengaluru</p>
          <p>Email: pratika.05ng@gmail.com</p>
          <p>Phone: +91 7892336234</p>
        </div>
        </div>
        <footer className="fixed mt-10 bottom-0 left-0 w-full bg-black text-gray-400 py-6 z-50">
        <p className="text-center text-xs pt-8">© 2024 Music School. All rights reserved.</p></footer>
      
    </div>
  )
}

export default Page
