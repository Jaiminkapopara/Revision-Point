"use client"

import { getActiveSchools } from '@/services/schools.services';
import { useState } from 'react';
import CatLoader from '@/components/loaders/CatLoader';
import { toastError } from '@/utils/toast.utils';
import { useEffect } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import SchoolCard from './components/SchoolCard';
import { QUERY_KEYS } from '@/app/admin/schools/utils/constants';

const Schools = () => {

  const router = useRouter();

  const [searchTerm, setSearchTerm] = useState("")

  const { data: schools, isLoading: schoolsLoading, error: schoolsError } = useQuery({
    queryKey: QUERY_KEYS.ACTIVE_SCHOOLS,
    queryFn: getActiveSchools,
    select: (data) => data?.data?.result || [],
  })

  console.log("schools", schools)

  useEffect(() => {
    if (schoolsError) {
      toastError(`Error fetching schools`, schoolsError);
    }
  }, [schoolsError])

  const filteredSchools = schools?.filter(
    (school) =>
      school.school_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      school?.location?.toLowerCase()?.includes(searchTerm?.toLowerCase()),
  )

  const handleSchoolClick = (school) => {
    router.push(`/schools/${school.school_id}`)
  }

  if (schoolsLoading) {
    return <div className="flex justify-center items-center"><CatLoader /></div>
  }

  return (
    <main>
      <div className="flex flex-col items-center justify-between gap-8 lg:gap-4 w-full max-w-7xl mx-auto lg:p-10 p-4">
        <div className="">
          <div className="">
            <div className="text-center mb-8">
              <h1 className="text-4xl text-blue-primary font-bold mb-4">Schools Directory</h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Discover top educational institutions and explore their programs, exams, and opportunities
              </p>
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input
                  placeholder="Search schools by name or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 h-14 text-lg border-2 rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Schools Grid */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredSchools.map((school) => (
              <SchoolCard key={school.school_id} school={school} onSchoolClick={handleSchoolClick} />
            ))}
          </div>

          {filteredSchools.length === 0 && (
            <div className="text-center py-16">
              <Search className="h-16 w-16 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold mb-2">No schools found</h3>
              <p className="text-muted-foreground text-lg">Try adjusting your search terms to find more schools.</p>
            </div>
          )}
        </div>

      </div>
    </main>
  )
}

export default Schools
