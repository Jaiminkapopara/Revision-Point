"use client"

import { useParams } from 'next/navigation';
import CourseDetail from './components/CourseDetail';
import { COURSES } from '@/constants/courses';
import Link from 'next/link';

const Course = () => {

  const { courseId } = useParams()

  const course = COURSES.find((course) => course.course_id === courseId)

  if (!course) {
    return (
      <main>
        <div className="flex flex-col items-center justify-center gap-8 lg:gap-4 w-full max-w-7xl mx-auto lg:p-10 p-4">
          <div className="flex flex-col items-center justify-center gap-4">
            <h1 className="text-5xl font-bold text-blue-primary">Course Not Found</h1>
            <p className="text-lg text-muted-foreground">The course you are looking for might have been removed, or it might be temporarily unavailable.</p>
            <Link href="/courses" className="text-blue-primary hover:text-blue-primary/70 underline">Go back to courses</Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main>
      <div className="flex flex-col items-center justify-center gap-8 lg:gap-4 w-full max-w-7xl mx-auto lg:p-10 p-4">
        <CourseDetail course={course} />
      </div>
    </main>
  )
}

export default Course
