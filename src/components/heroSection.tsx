"use client";
import React from "react";
import { motion } from "motion/react";
import { LampContainer } from "@/components/ui/lamp";
function HeroSection() {
  return (
    <div className="h-[100vh] md:h-[40rem] w-full rounded-md flex flex-col items-center justify-center relative overflow-hidden mx-auto py-10 md:py-0">
      <LampContainer>
      <motion.h1
        initial={{ opacity: 0.5, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="mt-10 md:mt-20 bg-gradient-to-br from-slate-300 to-slate-500 py-4 bg-clip-text text-center  tracking-tight text-transparent md:text-7xl"
      >
        <p className="text-4xl font-medium md:text-7xl">Full Stack Web Developer </p><br /> <p className="text-3xl font-medium md:text-5xl">Hi!   I am Pratika N G</p> <span className="text-xl font-medium md:text-2xl">based in India</span>.
      </motion.h1>
    </LampContainer>
    </div>
  )
}

export default HeroSection
