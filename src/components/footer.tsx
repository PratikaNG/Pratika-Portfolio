"use client";
import React from "react";
import { FloatingDock } from "./ui/floating-dock";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandX,
  IconHome,
  IconNewSection,
  IconTerminal2,
} from "@tabler/icons-react";

export default function Footer() {
  const links = [
    {
      title: "Home",
      icon: (
        <IconHome className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "/",
      external: false,
    },
    {
      title: "Projects",
      icon: (
        <IconTerminal2 className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "/projects",
      external: false,
    },
    {
      title: "Experience",
      icon: (
        <IconNewSection className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "/experience",
      external: false,
    },
    {
      title: "Twitter",
      icon: (
        <IconBrandX className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "https://x.com/NgPratika26461",
      external: true,
    },
    {
      title: "GitHub",
      icon: (
        <IconBrandGithub className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "https://github.com/PratikaNG",
      external: true,
    },
    {
      title: "LinkedIn",
      icon: (
        <IconBrandLinkedin className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "https://www.linkedin.com/in/pratika-ng/",
      external: true,
    },
  ];

  return (
    <footer className="mt-10 bottom-0 left-0 w-full bg-black text-gray-400 py-6 z-50">
      <div className="max-w-6xl mx-auto grid grid-cols-1 gap-4">
        <div className="flex items-center justify-center w-full">
          <FloatingDock
            mobileClassName="translate-y-20"
            items={links.map((link) => ({
              ...link,
              href: link.href,
              // Open external links in a new tab
              onClick: link.external
                ? () => window.open(link.href, "_blank")
                : undefined,
            }))}
          />
        </div>

        <p className="text-center text-xs pt-2">© 2025 All rights reserved.</p>
      </div>
    </footer>
  );
}

