import Image from "next/image";
import React from "react";

const TestimonialCard = ({ data }) => {
  return (
    <div className="w-72 min-h-80 border border-white rounded-3xl p-4 flex flex-col items-center justify-around gap-4">
      <div className="flex items-center justify-center size-24 relative">
        <Image src={data.image} alt={data.name} fill className="object-contain rounded-full" />
      </div>
      <div className="flex flex-col items-center justify-center gap-2">
        <p className="text-md text-white text-center text-balance">
          {data.description}
        </p>
        <h1 className="text-2xl font-bold text-white">{data.name}</h1>
      </div>
    </div>
  );
};

export default TestimonialCard;
