"use client"

import React from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query';
import ContactForm from './components/ContactForm';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Mail, PhoneCall } from 'lucide-react';

const Contact = () => {

  const queryclient = useQueryClient();

  return (
    <main>
      <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-8 lg:gap-4 w-full max-w-7xl mx-auto lg:p-10 p-4">
        <div className="w-full lg:w-3/5 max-w-xl h-full flex flex-col gap-4 lg:gap-8">
          <h2 className="text-4xl font-bold text-blue-secondary dark:text-white">
            Parent’s Testimonials
          </h2>
          <p className="text-muted-foreground text-sm">
            it is a long established fact that a reader will be distracted by
            the readable content of a page when looking at its layout. The point
            of using Lorem Ipsum is that it has a more-or-less normal
            distribution of letters, as opposed to using 'Content here, content
            here', making it look like readable English.
          </p>
          <div className="flex flex-col gap-2 rounded-lg border overflow-hidden">
            <div className=" p-4">
              <p className="text-muted-foreground">
                The web design course provided a solid foundation for me. The
                instructors were knowledgeable and supportive, and the
                interactive learning environment was engaging. I highly
                recommend it!
              </p>
            </div>
            <div className="bg-blue-tertiary flex items-center justify-between gap-4 p-4">
              <Image
                src="/assets/images/sign-in/parents-testimonials/parent1.png"
                alt="Testimonial 1"
                width={60}
                height={60}
              />
              <p className="text-muted-foreground text-align-left w-full">
                Sarah L
              </p>
              <Button variant="primary">Read More</Button>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="relative">
              <div className="absolute right-0 w-[40%] h-full -z-10 bg-gradient-to-r from-green-500 via-emerald-500 to-emerald-900 shadow-lg backdrop-blur-lg rounded-full" />
              <div className="flex items-center justify-between gap-4 p-4 rounded-lg border bg-card/25 shadow-sm backdrop-blur-lg">
                <div className='text-green-700 dark:text-green-400 border-green-500 bg-green-400/25 dark:bg-green-400/15 hover:bg-green-400/35 dark:hover:bg-green-400/20 p-4 rounded-full'>
                  <PhoneCall size={22} />
                </div>
                <div className='flex gap-2 items-center justify-between w-full'>
                  <p className='text-green-700 dark:text-green-400 font-semibold text-lg'>
                    Call Us
                  </p>
                  <p className='text-black/80 dark:text-white text-lg font-bold'>
                    +91 1234567890
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute right-0 w-[60%] h-full -z-10 bg-gradient-to-r from-fuchsia-500 via-pink-500 to-red-500 shadow-lg backdrop-blur-lg rounded-full rounded-bl-none" />
              <div className="flex items-center justify-between gap-4 p-4 rounded-lg border bg-card/25 shadow-sm backdrop-blur-lg">
                <div className='text-pink-700 dark:text-pink-400 border-pink-500 bg-pink-400/25 dark:bg-pink-400/15 hover:bg-pink-400/35 dark:hover:bg-pink-400/20 p-4 rounded-full'>
                  <Mail size={22} />
                </div>
                <div className='flex gap-2 items-center justify-between w-full'>
                  <p className='text-pink-700 dark:text-pink-400 font-semibold text-lg'>
                    Email Us
                  </p>
                  <p className='text-black/80 dark:text-white text-lg font-bold'>
                    info@revisionpoint.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-2/5 max-w-xl h-full">
          <ContactForm />
        </div>
      </div>
    </main>
  )
}

export default Contact
