import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const OfferCard = ({ data }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-4 bg-card rounded-lg p-4 shadow-md w-full md:w-60">
      <div className="h-20 w-40 relative">
        <Image
          src={data.image}
          alt={data.title}
          fill
          className="object-contain"
        />
      </div>
      <h3 className="text-lg font-bold text-center text-balance">{data.title}</h3>
      <Button variant="primary">
        <Link href={data.link} className="flex items-center gap-2">
          <ArrowRightIcon size={20} /> Read More
        </Link>
      </Button>
    </div>
  );
};

export default OfferCard;
