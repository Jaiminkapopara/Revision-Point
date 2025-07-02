"use client"

import FeatureCard from "@/app/(app)/components/FeatureCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import Image from "next/image";
import {
  FEATURES,
  OFFERS,
  OUR_STARS,
  PATH_TO_EXAM_SUCCESS,
  SERVICES,
  SHOWCASE_QUESTIONS,
} from "./utils/constants";
import ShowcaseQuestion from "./components/ShowcaseQuestion";
import OfferCard from "./components/OfferCard";
import Offer from "./components/Offer";
import ServiceCard from "./components/ServiceCard";
import Testimonial from "./components/Testimonial";
import OurStarCard from "./components/OurStarCard";
import { Input } from "@/components/ui/input";
import QuestionCard from "@/components/QuestionCard";
import { useQuery } from "@tanstack/react-query";
import { getLastQuestion } from "@/services/questions.services";
import { getAllQuestionTopics } from "@/services/questionTopics.services";
import { QUERY_KEYS as TOPIC_QUERY_KEYS } from "@/app/admin/topics/utils/constants"
import { useEffect, useMemo } from "react";
import { toastError } from "@/utils/toast.utils";

export default function Home() {

  const { data: question, isLoading: questionLoading, error: questionError, isError: questionIsError } = useQuery({
    queryKey: ["lastQuestion"],
    queryFn: getLastQuestion,
    select: (data) => data?.data?.result?.[0] || [],
  })

  const { data: topics, isLoading: topicsLoading, error: topicsError, isError: topicsIsError } = useQuery({
    queryKey: TOPIC_QUERY_KEYS.TOPICS,
    queryFn: getAllQuestionTopics,
    select: data => data?.data?.result
  })

  console.log("question", question)

  useEffect(() => {
    if (questionError) {
      toastError("Error while fetching last question", questionError)
    }
    if (topicsError) {
      toastError("Error while fetching topics", topicsError)
    }
  }, [topicsError, questionError])

  const topicOptions = useMemo(() => {
    if (!topics) return []
    return topics.map((option) => {
      return ({ label: option.topic_name, value: option.topic_id })
    })
  }, [topics])

  return (
    <main className="">
      <div className="flex flex-col items-center justify-center w-full max-w-7xl mx-auto md:p-10 p-5 overflow-x-hidden">
        <div className="flex items-center justify-between gap-4 w-full xl:flex-row flex-col">
          <div className="flex flex-col items-start justify-center gap-10 md:gap-20 w-full">
            <div className="flex flex-col items-start justify-center gap-4">
              <Chip
                className="gap-1"
                variant="light"
                color="blue"
                radius="md"
                size="sm"
                border="none"
              >
                Selection Guaranteed
              </Chip>
              <h1 className="text-blue-primary text-4xl font-extrabold uppercase text-balance">
                Master exams with our prep platform!
              </h1>
              <p className="text-muted-foreground text-md text-balance">
                A comprehensive exam prep platform offering tailored resources
                and expert guidance for success. Maximize your potential and
                conquer exams with confidence
              </p>
              <Button variant="primary">Get Started</Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 justify-items-center gap-4 w-full h-full">
              {FEATURES.map((feature) => (
                <FeatureCard key={feature.title} data={feature} />
              ))}
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 w-full">
            <Image
              src="/assets/images/home/home-boy.png"
              alt="Hero Image"
              width={1000}
              height={1000}
            />
          </div>
        </div>
        {(topicsIsError || questionIsError || questionLoading || topicsLoading)
          ? <ShowcaseQuestion data={SHOWCASE_QUESTIONS[0]} />
          : <div className="flex items-center justify-center pt-10 relative w-full">
            <Image src="/assets/images/spring-red-doodle-1.png" alt="Spring Red Doodle" width={300} height={300} className="absolute lg:-top-10 lg:-left-10 -top-30 -left-20 lg:z-0 z-10" />
            <Image src="/assets/images/spring-red-doodle-2.png" alt="Spring Red Doodle" width={400} height={300} className="absolute lg:-bottom-50 lg:-right-10 -bottom-50 -right-30 lg:z-0 z-10" />
            <QuestionCard key={question.questionId} data={question} topicOptions={topicOptions} hasSubscription />
          </div>
        }
        <div className="w-full md:my-20 my-10">
          <h2 className="text-3xl font-bold text-center mb-8 text-blue-secondary dark:text-white">
            What We Offer
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-items-center md:gap-6 gap-4">
            {OFFERS.map((offer) => (
              <OfferCard key={offer.title} data={offer} />
            ))}
          </div>
        </div>
      </div>
      <Offer />
      <div className="flex flex-col items-center justify-center w-full max-w-7xl mx-auto md:p-10 p-5">
        <div className="py-10">
          <h2 className="text-3xl font-bold text-center mb-8 text-blue-secondary dark:text-white">
            Your Path to Academic Success Starts Here
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 justify-items-center md:gap-6 gap-4 w-full">
            {SERVICES.map((service) => (
              <ServiceCard key={service.title} data={service} />
            ))}
          </div>
        </div>
        <div className="py-10 w-full">
          <h2 className="text-3xl font-bold text-center mb-8 text-blue-secondary dark:text-white">
            Unlock Your Path to Exam Success
          </h2>
          <div className="grid md:grid-cols-3 grid-cols-1 justify-items-stretch">
            {PATH_TO_EXAM_SUCCESS.map((path) => (
              <div key={path} className="flex md:flex-row flex-col items-center justify-center">
                <div className="flex items-center justify-center gap-4 bg-blue-primary/10 rounded-full p-4">
                  <h3 className="text-lg font-bold text-center dark:text-white text-blue-secondary whitespace-nowrap">
                    {path}
                  </h3>
                </div>
                <div className="flex items-center justify-center w-full">
                  <div className="border-blue-primary border-2 border-dashed md:w-full w-0 md:h-0 h-20 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex flex-col items-start justify-center col-span-2 gap-4">
            <div className="flex items-center justify-center gap-4">
              <Image
                src="/assets/svgs/home/avatar.svg"
                alt="Create Account"
                width={70}
                height={70}
              />
              <h2 className="text-3xl font-semibold text-balance text-blue-secondary dark:text-white">
                Create your account <br /> & Unlock the papers
              </h2>
            </div>
            <p className="text-muted-foreground text-md text-balance max-w-xl">
              Unlock access to premium exam papers tailored to your needs.
              Choose from a wide range of subjects and levels to practice
              effectively. Invest in your success and gain the edge you need to
              excel in your exams.
            </p>
            <Button variant="primary">Create Account</Button>
          </div>
          <div className="flex flex-col items-center justify-center col-span-1">
            <Image
              src="/assets/images/home/laptop.png"
              alt="Hero Image"
              width={400}
              height={400}
            />
          </div>
        </div>
      </div>
      <Testimonial />
      <div className="flex flex-col items-center justify-center gap-10 w-full max-w-7xl mx-auto md:p-10 p-5 pb-0 md:pb-0">
        <div className="flex flex-col items-center justify-center md:py-20 md:gap-10 gap-5 w-full">
          <div className="flex gap-4 justify-between items-center w-full">
            <h2 className="text-3xl font-bold text-start text-blue-secondary dark:text-white w-full">
              Our Stars
            </h2>
            <span className="w-full h-0 border-2 dark:border-amber-700 border-amber-500 border-dashed" />
            <span className="size-0 dark:border-amber-700 border-amber-500 !border-b-transparent border-20 " />
          </div>
          <div className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 justify-items-stretch">
            {OUR_STARS.map((item, index) => (
              <OurStarCard key={index} data={item} />
            ))}
          </div>
          <div className="flex gap-4 justify-between items-center w-full">
            <span className="size-0 dark:border-amber-700 border-amber-500 !border-b-transparent border-20 " />
            <span className="w-full h-0 border-2 dark:border-amber-700 border-amber-500 border-dashed" />
          </div>
        </div>
        <div className="flex flex-col items-center justify-center w-full relative w-full md:pb-20 pb-10 overflow-hidden">
          <div className="flex md:flex-row flex-col items-center justify-between gap-4 w-[90%] bg-blue-primary rounded-2xl z-10">
            <div className="flex flex-col items-start justify-between gap-4 min-h-80 md:p-10 p-5">
              <p className="text-white text-lg uppercase">
                100% Selection guaranteed
              </p>
              <h2 className="text-white md:text-4xl text-3xl font-bold">
                Get started with Revision point now
              </h2>
              <p className="text-white text-md max-w-80">
                It is a long established fact that a reader will be by the
                readable when looking at it layout.{" "}
              </p>
              <div className="flex items-center gap-4">
                <Input
                  variant="none"
                  className="max-w-96 xl:w-96 rounded-full border-none bg-blue-500 text-white placeholder:text-white"
                  placeholder="Your Email here..."
                />
                <Button
                  variant="none"
                  className="text-blue-primary bg-white rounded-full"
                >
                  Get Started
                </Button>
              </div>
            </div>
            <div className="relative flex items-center justify-center md:w-60 md:h-70 size-50 md:m-0 mb-4">
              <Image
                src="/assets/images/home/bye-boy.png"
                alt="kid"
                fill
                className="object-contain"
              />
            </div>
          </div>
          <div className="absolute top-10 w-full min-h-96 rounded-4xl bg-blue-tertiary hidden md:block z-0" />
        </div>
      </div>
    </main>
  );
}