"use client"
import React, { useState } from "react";
import {  LayoutGrid } from "@/components/ui/layout-grid";
import { Button } from "@/components/ui/moving-border";
import { SparklesCore } from "./ui/sparkles";
import { TypewriterEffectSmooth } from "./ui/typewriter-effect";


export default function FeaturedSection(){
    
      const Objective = () => {
        const words = [
    {
      text: "My",
    },
    {
      text: "Objective.",
      className: "text-blue-500 dark:text-blue-500",
    },
  ];
        return(
    <div>
        <p className="font-bold md:text-3xl text-xl text-white m-4">
          <TypewriterEffectSmooth words={words} />
        </p>
        <p className="font-normal text-base text-white"></p>
        <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
          Passionate and detail oriented Frontend Developer with handson experience in React.js, Javascript and full-stack web development.<br />
          Skilled in building responsive, user-friendly applications and eager to contribute to innovative projects while expanding expertise in full-stack development.
        </p>
      </div>
  );
      }
      const Learning = () => {
        const words = [
    {
      text: "Exploring",
    },
    {
      text: "in",
    },
    {
      text: "free time.",
      className: "text-blue-500 dark:text-blue-500",
    },
  ];
        return(
    <div>
        <p className="font-bold md:text-4xl text-xl text-white m-5">
          <TypewriterEffectSmooth words={words} />
        </p>
        <ul className="list-none flex flex-col gap-2 text-sm md:text-base text-gray-700 dark:text-gray-300">
    <li className="flex items-center gap-2">
      <span className="text-purple-500">✅</span>
      Data Structures & Algorithms (DSA)
    </li>
    <li className="flex items-center gap-2">
      <span className="text-purple-500">✅</span>
      Docker
    </li>
    <li className="flex items-center gap-2">
      <span className="text-purple-500">✅</span>
      CCNA
    </li>
  </ul>

    </div>
  );
      }
      const TechStack = () => {
        const words = [
    {
      text: "Current",
    },
    {
      text: "Tech Stack.",
      className: "text-blue-500 dark:text-blue-500",
    },
  ];
        return(
    <div>
      <p className="font-bold md:text-4xl text-xl text-white m-5">
          <TypewriterEffectSmooth words={words} />
        </p>
    <div className="h-auto w-full bg-black flex flex-col items-center justify-center overflow-hidden rounded-md mt-2">
        <p className="font-normal my-4 max-w-lg text-neutral-200 md:text-3xl text-xl">
          MongoDB Express React NodeJS
        </p>
        <div className="w-[40rem] h-20 relative">
          {/* Gradients */}
          <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-3/4 blur-sm" />
          <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-3/4" />
          <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[5px] w-1/4 blur-sm" />
          <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/4" />
  
          {/* Core component */}
          <SparklesCore
            background="transparent"
            minSize={0.4}
            maxSize={1}
            particleDensity={1200}
            className="w-full h-full"
            particleColor="#FFFFFF"
          />
  
          <div className="absolute inset-0 w-full h-full bg-black [mask-image:radial-gradient(350px_200px_at_top,transparent_20%,white)]"></div>
        </div>
      </div>
    </div>
  );
      }
        const Connect = () => {
          const [copied, setCopied] = useState(false);

      const copyEmail = () => {
        navigator.clipboard.writeText("pratika.05ng@gmail.com")
          .then(() => {
            setCopied(true); // update state to show copied
            setTimeout(() => setCopied(false), 2000); // revert after 2s
          })
          .catch((err) => {
            console.error("Failed to copy: ", err);
          });
      };
      const words = [
    {
      text: "Let's",
    },
    {
      text: "Connect.",
      className: "text-blue-500 dark:text-blue-500",
    },
  ];
        return(
          <div>
          <p className="font-bold md:text-4xl text-xl text-white m-5">
            <TypewriterEffectSmooth words={words} />
          </p>
      <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl  dark:bg-dot-white/[0.2] bg-dot-black/[0.2] [mask-image:radial-gradient(ellipse_at_center,white,transparent)]  border border-transparent dark:border-white/[0.2] bg-neutral-100 dark:bg-black  justify-center items-center m-2">
        <Button
            onClick={()=>{copyEmail()}}
            borderRadius="1.75rem"
            className="bg-white dark:bg-slate-900 text-black dark:text-white border-neutral-200 dark:border-slate-800 mt-2"
          >
            {copied ? "Copied!" : "Copy my email"}
          </Button>
      </div>
      </div>
        )
    };


  const items = [
    {
      id: 1,
      content: <Objective />,
      className: "md:col-span-2",
      header:"Objective",
      thumbnail:
        "https://images.unsplash.com/photo-1476231682828-37e571bc172f?q=80&w=3474&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 2,
      content: <Learning />,
      className: "col-span-1",
      header:"Explore",
      thumbnail:
        "https://images.unsplash.com/photo-1464457312035-3d7d0e0c058e?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 3,
      content: <Connect />,
      className: "col-span-1",
      header:"Connect",
      thumbnail:
        "https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 4,
      content: <TechStack />,
      className: "md:col-span-2",
      header:"Tech stack",
      thumbnail:
        "https://images.unsplash.com/photo-1475070929565-c985b496cb9f?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    
  ];

  return (
      <div className="py-12 bg-gray-900">
        <div className="h-screen py-20 w-full">
        <LayoutGrid cards={items} />
      </div>
      </div>
    );
}
