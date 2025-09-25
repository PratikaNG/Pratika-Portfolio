// "use client";
// import React, { useState } from "react";
// import { HoveredLink, Menu, MenuItem, ProductItem } from "./ui/navbar-menu";
// import { cn } from "@/utils/utils";
// import Link from "next/link";

// function Navbar({ className }: { className?: string }) {
//      const [active, setActive] = useState<string | null>(null);
//   return (
//     <div className={cn("fixed top-10 inset-x-0 max-w-2xl mx-auto z-50", className)}
//      >
//       <Menu setActive={setActive} >
//         <Link href={"/"} className={active? "active font-bold border-b-2 border-primary": ""}>
//         <MenuItem setActive={setActive} active={active} item="Home">
        
//         </MenuItem>
//         </Link>
        
//         <Link href={""} className={active? "active font-bold border-b-2 border-primary": ""}>
//         <MenuItem setActive={setActive} active={active} item="About" >
//         <div className="flex flex-col space-y-4 text-sm">
//         <HoveredLink href="/projects">My projects</HoveredLink>
//         <HoveredLink href="/experience">My experience</HoveredLink>
//         </div>
//         </MenuItem></Link>
//         <Link href={"/contact"} className={active? "active font-bold border-b-2 border-primary": ""}>
//         <MenuItem setActive={setActive} active={active} item="Contact">
        
//         </MenuItem>
//         </Link>
//       </Menu>
//     </div>
//   )
// }

// export default Navbar


"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandX,
  IconHome,
  IconNewSection,
  IconPhone,
  IconTerminal2,
} from "@tabler/icons-react";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { title: "Home", href: "/", icon: <IconHome />, external: false },
    { title: "Projects", href: "/projects", icon: <IconTerminal2 />, external: false },
    { title: "Experience", href: "/experience", icon: <IconNewSection />, external: false },
    { title: "Contact", href: "/contact", icon: <IconPhone />, external: false },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-black text-gray-300 px-8 py-4 shadow-md z-50 flex justify-center space-x-8">
      {links.map(({ title, href, icon, external }) => {
        const isActive = !external && pathname === href; // highlight only internal links

        return external ? (
          <a
            key={title}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center space-x-1 transition-colors ${
              isActive ? "text-blue-500 font-semibold" : "hover:text-white"
            }`}
          >
            {icon}
            <span>{title}</span>
          </a>
        ) : (
          <Link
            key={title}
            href={href}
            className={`flex items-center space-x-1 transition-colors ${
              isActive ? "text-blue-500 font-semibold" : "hover:text-white"
            }`}
          >
            {icon}
            <span>{title}</span>
          </Link>
        );
      })}
    </nav>
  );
}

