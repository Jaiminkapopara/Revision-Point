import React from "react";
import { ThemeButton } from "./ui/theme-button";
import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center p-4 w-full">
      <div className="flex items-center justify-between gap-4 w-full max-w-8xl mx-auto">
        <Link href="/"><Image src="/assets/svgs/home/logo-with-name.svg" alt="logo" width={200} height={32} /></Link>
        <div className="items-center gap-4 px-8 w-full justify-start text-md text-muted-foreground xl:flex hidden">
          <Link href="/" className="hover:text-blue-primary">Home</Link>
          <Link href="/" className="hover:text-blue-primary">Exam Papers</Link>
          <Link href="/" className="hover:text-blue-primary">Mock Papers</Link>
          <Link href="/" className="hover:text-blue-primary">Tutions</Link>
          <Link href="/" className="hover:text-blue-primary">Assessments</Link>
          <Link href="/" className="hover:text-blue-primary">Schools</Link>
          {/* <Link href="/games" className="hover:text-blue-primary">Games</Link> */}
          <Link href="/admin" className="hover:text-blue-primary">Admin</Link>
        </div>
        <ThemeButton />
      </div>
    </nav>
  );
};

export default Navbar;
