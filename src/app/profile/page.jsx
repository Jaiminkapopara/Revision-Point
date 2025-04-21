import { redirect } from 'next/navigation';
import React from 'react'

const ProfilePage = () => {

  redirect("/profile/dashboard");

  return (
    <div className="min-h-screen w-full">

    </div>
  )
}

export default ProfilePage
