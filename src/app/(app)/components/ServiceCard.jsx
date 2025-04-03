import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ServiceCard = ({ data }) => {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-4 rounded-lg p-8", data?.backgroundColor)}>
      <div className={cn("w-40 h-40 relative", data?.imageSize)}>
        <Image src={data.image} alt={data.title} fill className="object-contain" />
      </div>
      <h3 className="text-lg font-bold text-center">{data.title}</h3>
      <p className="text-md text-gray-500 text-center">{data.description}</p>
      <Link href={data.link} className="text-blue-500">
        <Button variant={data?.buttonVariant}>Learn More</Button>
      </Link>
    </div>
  );
};

export default ServiceCard;
