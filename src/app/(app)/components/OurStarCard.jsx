import Image from "next/image";
import React from "react";

const OurStarCard = ({ data }) => {
  return (
    <div className="min-w-72 min-h-80 rounded-3xl p-4 flex flex-col items-center justify-around gap-8">
      <div className="flex items-end justify-center size-80 relative">
        <Image
          src={data.image}
          alt={data.name}
          fill
          className="object-contain"
        />
        <div className="size-60 bg-blue-primary rounded-3xl"></div>
      </div>
      <div className="flex flex-col items-start justify-center gap-2 w-60">
        <h1 className="text-2xl font-bold text-white">{data.name}</h1>
        <p className="text-xl font-bold text-muted-foreground text-start text-balance">
          Year {data.age}
        </p>
      </div>
    </div>
  );
};

export default OurStarCard;
