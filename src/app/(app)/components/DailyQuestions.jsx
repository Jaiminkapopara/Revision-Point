"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { CalendarDays } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Chip } from "@/components/ui/chip";
import QuestionCard from "@/components/QuestionCard";
import { cn } from "@/lib/utils";

// The API sends the day it built the set for (YYYY-MM-DD, in the audience's
// timezone). Formatting it here keeps the label in sync with the rotation
// instead of with the visitor's clock.
const formatDate = (dateKey) => {
  if (!dateKey) return "";

  const [year, month, day] = dateKey.split("-").map(Number);
  if (!year || !month || !day) return "";

  return new Date(year, month - 1, day).toLocaleDateString(undefined, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const DailyQuestions = ({ questions = [], date, topicOptions = [] }) => {
  const [api, setApi] = useState(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;

    const onSelect = () => setCurrent(api.selectedScrollSnap());

    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);

    return () => {
      api?.off("select", onSelect);
      api?.off("reInit", onSelect);
    };
  }, [api]);

  return (
    <div className="w-full pt-10">
      <div className="flex flex-col items-center justify-center gap-2 text-center">
        <h2 className="text-3xl font-bold text-blue-secondary dark:text-white">
          Questions of the Day
        </h2>
        <p className="text-muted-foreground text-md text-balance max-w-xl">
          {questions.length} handpicked questions across different subjects and
          topics. Come back tomorrow for a brand new set.
        </p>
        {date && (
          <Chip
            className="gap-1"
            variant="light"
            color="blue"
            radius="md"
            size="sm"
            border="none"
          >
            <CalendarDays className="h-3.5 w-3.5" />
            {formatDate(date)}
          </Chip>
        )}
      </div>

      <div className="flex items-center justify-center pt-6 relative w-full">
        <Image
          src="/assets/images/spring-red-doodle-1.png"
          alt="Spring Red Doodle"
          width={300}
          height={300}
          className="absolute lg:-top-10 lg:-left-10 -top-30 -left-20 lg:z-0 z-10"
        />
        <Image
          src="/assets/images/spring-red-doodle-2.png"
          alt="Spring Red Doodle"
          width={400}
          height={300}
          className="absolute lg:-bottom-50 lg:-right-10 -bottom-50 -right-30 lg:z-0 z-10"
        />

        <Carousel
          opts={{ align: "start" }}
          className="w-full max-w-3xl lg:w-3xl z-10"
        >
          <CarouselContent>
            {questions.map((question, index) => (
              <CarouselItem key={question.questionId}>
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                    <span className="text-sm font-medium text-muted-foreground">
                      Question {index + 1} of {questions.length}
                    </span>
                    {/* Papers do not always have a subject linked, so fall back
                        to the paper title rather than showing nothing. */}
                    {(question.subjectName || question.paperTitle) && (
                      <Chip
                        className="gap-1"
                        variant="light"
                        color="blue"
                        radius="md"
                        size="sm"
                        border="none"
                      >
                        {question.subjectName || question.paperTitle}
                      </Chip>
                    )}
                  </div>
                  <QuestionCard
                    data={question}
                    topicOptions={topicOptions}
                    hasSubscription
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="-left-4 md:-left-12 size-10" />
          <CarouselNext className="-right-4 md:-right-12 size-10" />
        </Carousel>
      </div>

      {questions.length > 1 && (
        <div className="flex items-center justify-center gap-2 pt-6">
          {questions.map((question, index) => (
            <button
              key={question.questionId}
              type="button"
              aria-label={`Go to question ${index + 1}`}
              onClick={() => api?.scrollTo(index)}
              className={cn(
                "h-2 rounded-full transition-all cursor-pointer",
                index === current
                  ? "w-6 bg-blue-primary"
                  : "w-2 bg-blue-primary/30 hover:bg-blue-primary/50"
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default DailyQuestions;
