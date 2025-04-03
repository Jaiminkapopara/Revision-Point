import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Footer = () => {
  return (
    <footer className="flex justify-between items-center p-10 w-full bg-blue-secondary text-white">
      <div className="flex flex-col gap-4 w-full max-w-8xl mx-auto">
        <div className="flex items-center justify-center gap-4 w-full">
          <Image src="/assets/svgs/home/white-logo-with-name.svg" alt="logo" width={200} height={32}/>
          <div className="flex items-center justify-center gap-4 w-full">
          </div>
        </div>
        <div className="flex items-center justify-between gap-4 w-full">
        <p>Copyright © 2020 - 2024 Revision point</p>
        <p>All Rights Reserved | Terms and Conditions | Privacy Policy</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
