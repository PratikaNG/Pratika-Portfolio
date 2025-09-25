"use client";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { TypewriterEffectSmooth } from "@/components/ui/typewriter-effect";
import myData from "@/data.json"

// interface Project{
//     id: number,
//     name: string,
//     description: string,
//     html_url: string,
//     deployments_url: string,
//     isFeatured: boolean,
//     image_url:string
// }
export default function page() {
  const words = [
    {
      text: "Few",
    },
    {
      text: "deployed projects among others.",
      className: "text-blue-500 dark:text-blue-500",
    },
  ];
  return (
    <div className="min-h-screen w-full bg-black py-12 pt-36">
      
      <h1 className="text-center text-lg md:text-5xl justify-center mx-10"><TypewriterEffectSmooth words={words} /></h1>
      <div className="flex flex-wrap justify-center gap-8">
        {myData.deployedProjects.map((item)=>(
        <CardContainer className="inter-var" key={item.id}>
      <CardBody className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-6 border  ">
        <CardItem
          translateZ="50"
          className="text-xl font-bold text-neutral-600 dark:text-white"
        >
         {item.name}
        </CardItem>
        <CardItem
          as="p"
          translateZ="60"
          className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300"
        >
         {item.description}
        </CardItem>
        <CardItem translateZ="100" className="w-full mt-4">
          <img
            src={item.image_url}
            height="1000"
            width="1000"
            className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
            alt={item.name}
          />
        </CardItem>
        <div className="flex justify-end items-center mt-20">
          <CardItem
            translateZ={20}
            as="a"
            href={item.deployments_url}
            target="__blank"
            className="px-4 py-2 rounded-xl bg-black dark:bg-white dark:text-black text-white text-xs font-bold float-right"
          >
            Check this out →
          </CardItem>
        </div>
      </CardBody>
    </CardContainer>))}
      </div>
    </div>
  )
}
