import React from "react";
import { TESTIMONIALS } from "../utils/constants";
import TestimonialCard from "./TestimonialCard";

const Testimonial = () => {
  return (
    <div className="w-full min-h-[80dvh] bg-blue-primary p-4 flex flex-col items-center justify-center gap-6 py-16">
      <h1 className="text-white text-3xl font-semibold text-center">
        95% of parents said their children enjoy using <br /> Revision point
      </h1>
      <p className="text-white text-center">
        Below are some of the reviews parents left on our App Store and Google Play
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {TESTIMONIALS.map((testimonial) => (
          <TestimonialCard key={testimonial.name} data={testimonial} />
        ))}
      </div>
    </div>
  );
};

export default Testimonial;
