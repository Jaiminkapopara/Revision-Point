"use client"

import { redirect } from 'next/navigation';
import React from 'react'

const Admin = () => {

  redirect("/admin/education-boards");

  return (
    <div>Admin</div>
  )
}

export default Admin
