import Link from 'next/link'
import React from 'react'

const SubNavbar = () => {
  return (
    <div className="justify-between items-center p-4 w-full bg-blue-primary text-white xl:flex hidden">
      <div className="flex items-center justify-center gap-4 w-full max-w-8xl mx-auto">
        <div className="flex items-center justify-center gap-4 px-8 w-full text-md uppercase">
          <Link href="/" className="">PRE 11+</Link>
          <Link href="/" className="">11+ Papers</Link>
          <Link href="/" className="">13+ Papers</Link>
          <Link href="/" className="">UKMT</Link>
          <Link href="/" className="">GCSC</Link>
          <Link href="/" className="">PRICING</Link>
        </div>
      </div>
    </div>
  )
}

export default SubNavbar
