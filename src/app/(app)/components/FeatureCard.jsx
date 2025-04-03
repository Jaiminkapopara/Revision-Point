import Image from "next/image";
import React from "react";

const FeatureCard = ({ data }) => {
  return (
    <div className="flex flex-col items-start justify-start gap-2 w-full max-w-50 min-h-50">
      <div className="relative w-16 h-14">
        <Image
          src={data.image}
          alt={data.title}
          fill
        />
      </div>
      <div className="text-lg font-bold">{data.title}</div>
      <p className="text-sm text-muted-foreground">{data.description}</p>
    </div>
  );
};

export default FeatureCard;
