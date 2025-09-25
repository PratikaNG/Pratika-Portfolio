"use client";
import React from "react";
import { Timeline } from "@/components/ui/timeline";
import myData from "@/data.json";

export function Experience() {
  const data = myData.experiences.map((item) => ({
    title: item.role,
    content: (
      <div>
        
          <p
            className="mb-4 text-xs font-normal text-neutral-800 md:text-sm dark:text-neutral-200"
          >
            {item.company} <span> {item.date} </span>
          </p>

        {item.points && (
          <div className="mb-6 space-y-2">
            {item.points.map((li: string, i: number) => (
              <div
                key={i}
                className="flex items-center gap-2 text-xs text-neutral-700 md:text-sm dark:text-neutral-300"
              >
                {li}
              </div>
            ))}
          </div>
        )}

        {/* {item.images && item.images.length > 0 && (
          <div className="grid grid-cols-2 gap-4">
            {item.images.map((src: string, i: number) => (
              <img
                key={i}
                src={src}
                alt={`${item.title}-img-${i}`}
                width={500}
                height={500}
                className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
              />
            ))}
          </div>
        )} */}
      </div>
    ),
  }));

  return (
    <div className="relative w-full overflow-clip">
      <Timeline data={data} />
    </div>
  );
}

