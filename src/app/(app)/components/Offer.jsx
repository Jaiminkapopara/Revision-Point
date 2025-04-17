import { Button } from "@/components/ui/button";
import Image from "next/image";
import React from "react";

const Offer = () => {
  return (
    <div className="w-full min-h-96 bg-gradient-to-b from-blue-200 to-sky-50 p-4">
      <div
        className="w-full min-h-96 bg-contain bg-center bg-no-repeat flex items-center justify-center md:flex-row flex-col"
        style={{ backgroundImage: "url('/assets/images/home/cloud.png')" }}
      >
        <div className="flex flex-col items-start justify-center">
          <h2 className="text-3xl text-center text-blue-secondary">
            Grab the best offers on
          </h2>
          <h1 className="text-5xl font-extrabold text-center text-blue-primary">
            Exam Papers
          </h1>
          <p className="text-muted-foreground mb-8 md:w-96 w-full">
            Get the best exam papers for your exams with the best prices and the
            best quality.
          </p>
          <Button variant="primary">Buy Now</Button>
        </div>
        <div className="flex flex-col items-center justify-center">
          <div className="relative size-60 md:size-90">
            <Image
              src="/assets/images/home/large-paper.png"
              alt="Exam"
              fill
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Offer;
