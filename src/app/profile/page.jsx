import { redirect } from 'next/navigation';
import React from 'react'

const ProfilePage = () => {

  redirect("/profile/papers");

  return (
    <div className="min-h-screen w-full">

    </div>
  )
}

export default ProfilePage
