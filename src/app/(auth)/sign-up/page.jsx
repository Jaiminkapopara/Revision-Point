import { Button } from '@/components/ui/button'
import Image from 'next/image'
import React from 'react'
import SignUpForm from './components/SignUpForm'
import SignInForm from '../sign-in/components/SignInForm'

const SignUpPage = () => {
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
        </div>
        <div className="w-full lg:w-2/5 max-w-xl h-full">
          <SignUpForm />
        </div>
      </div>
    </main>
  )
}

export default SignUpPage
