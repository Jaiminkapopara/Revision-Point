"use client"

import { redirect } from 'next/navigation'
import { useParams } from 'next/navigation'

const page = () => {

    const { schoolId } = useParams();

    redirect(`/admin/schools/${schoolId}/exam`);

}

export default page
