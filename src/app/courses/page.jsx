"use client"

import { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useRouter } from 'next/navigation';
import { COURSES } from '@/constants/courses';
import CourseCard from './components/CourseCard';

const Courses = () => {

  const router = useRouter();

  const [searchTerm, setSearchTerm] = useState("")

  const filteredCourses = COURSES?.filter(
    (course) =>
      course.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleCourseClick = (course) => {
    router.push(`/courses/${course.course_id}`)
  }

  return (
    <main>
      <div className="flex flex-col items-center justify-between gap-8 lg:gap-4 w-full max-w-7xl mx-auto lg:p-10 p-4">
        <div className="">
          <div className="">
            <div className="text-center mb-8">
              <h1 className="text-4xl text-blue-primary font-bold mb-4">Discover Amazing Courses</h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Transform your learning journey with our expertly crafted courses designed for every skill level
              </p>
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input
                  placeholder="Search courses by name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 h-14 text-lg border-2 rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredCourses.map((course, index) => (
              <CourseCard key={course.course_id} course={course} onCourseClick={handleCourseClick} index={index} />
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="text-center py-16">
              <Search className="h-16 w-16 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold mb-2">No courses found</h3>
              <p className="text-muted-foreground text-lg">Try adjusting your search terms to find more courses.</p>
            </div>
          )}
        </div>

      </div>
    </main>
  )
}

export default Courses
