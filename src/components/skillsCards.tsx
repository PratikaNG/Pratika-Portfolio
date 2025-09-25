"use client";
import React from "react";
import { InfiniteMovingCards } from './ui/infinite-moving-cards'
import myData from "@/data.json"
import { TypewriterEffectSmooth } from "./ui/typewriter-effect";


export default function SkillCards() {
  const words = [
    {
      text: "I",
    },
    {
      text: "have",
    },
    {
      text: "worked",
    },
    {
      text: "with",
    },
    
  ];
  return (
    
    <div className="h-full w-full dark:bg-black dark:bg-grid-white/[0.2] relative flex flex-col items-center justify-center overflow-hidden">
       
        <h2 className="text-3xl relative mt-5 font-bold text-center mb-8 z-10"><TypewriterEffectSmooth words={words} /></h2>
        <div className="flex justify-center w-full overflow-hidden px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-6xl">
               
        <InfiniteMovingCards
        items={myData.skills}
        direction="right"
        speed="fast"
        />
        <InfiniteMovingCards
        items={myData.otherSkills}
        direction="right"
        speed="fast"
        />
        </div>
    </div>
    </div>
   
  
    
  )
}
