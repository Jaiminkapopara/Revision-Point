import { CircleCheckBig } from "lucide-react";
import Image from "next/image";
import React from "react";

const ShowcaseQuestion = ({ data }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between w-full h-full bg-blue-tertiary rounded-lg md:p-8 p-6">
      <div className="flex flex-col items-start justify-start gap-4 w-full md:w-2/5 h-full">
        <h1 className="text-2xl font-bold">{data.title}</h1>
        <p className="text-sm text-muted-foreground">{data.description}</p>
        <h2 className="text-lg font-bold">{data.subheading}</h2>
        <div className="flex flex-col items-start justify-start gap-4">
          {data.options.map((option, index) => (
            <div key={index} className="flex gap-2 items-start">
              <CircleCheckBig size={20} className="text-green-500"/>
              <p className="text-sm text-muted-foreground">{option}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="relative flex items-center justify-center w-full md:w-3/5 md:h-96 h-64">
        <Image src={data.image} alt={data.title} fill className="object-contain"/>
      </div>
    </div>
  );
};

export default ShowcaseQuestion;
