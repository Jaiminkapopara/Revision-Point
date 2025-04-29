"use client"

import React, { useEffect, useState } from "react";
import { ThemeButton } from "./ui/theme-button";
import Image from "next/image";
import Link from "next/link";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getCookie } from "@/utils/cookies.utils";
import { getCoinByUserId } from "@/services/coins.services";
import { toastError, toastSuccess } from "@/utils/toast.utils";
import { getUserById } from "@/services/user.services";
import { Button } from "./ui/button";
import { getInitials } from "@/utils/getInitials.utils";
import { LogIn, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useUser } from "@/contexts/UserProvider";
import { userSignOut } from "@/services/auth.services";
import { QUERY_KEYS } from "@/utils/constants/query-keys";
import Cookies from "js-cookie";

const Navbar = () => {

  const router = useRouter()
  const { user, setUser } = useUser()
  const [userCookie, setUserCookie] = useState(null);
  const cookie = Cookies.get("user");

  console.log("js-cookie Cookies", cookie)

  // const userCookie = typeof document !== "undefined" ? getCookie("user") : null
  useEffect(() => {
    const cookie = typeof document !== "undefined" ? getCookie("user") : null;
    if (cookie) {
      setUserCookie(JSON.parse(cookie));
    } else {
      setUserCookie(null)
    }
    console.log("Cookies.get 1", Cookies.get("user"))
    console.log("userCookie", cookie)
  }, [router, user]);


  const { data: userDetails, isLoading: userDetailsLoading, error: userDetailsError } = useQuery({
    queryFn: () => getUserById({ userId: userCookie.user_id }),
    queryKey: QUERY_KEYS.USER_DETAILS,
    select: data => data?.data?.result,
    enabled: !!userCookie
  })

  const { data: coinDetails, isLoading: coinDetailsLoading, error: coinDetailsError } = useQuery({
    queryFn: getCoinByUserId,
    queryKey: QUERY_KEYS.COIN_DETAILS,
    select: data => data?.data?.result,
    enabled: !!userCookie
  })

  useEffect(() => {
    if (userDetailsError) {
      toastError("Error while fetching user details", userDetailsError)
    }
    if (coinDetailsError) {
      toastError("Error while fetching coin details", coinDetailsError)
    }
  }, [userDetailsError, coinDetailsError])

  useEffect(() => {
    if (userDetails || coinDetails) {
      console.log("setting user details")
      setUser({ ...userDetails, coins: coinDetails?.[0]?.coins })
    }
  }, [userDetails, coinDetails])

  const signOutMutation = useMutation({
    mutationFn: userSignOut,
    onSuccess: () => {
      toastSuccess("Signed out successfully")
      setUser(null)
      router.push("/");
    },
    onError: (error) => {
      toastError("Error while signing out", error)
    }
  })

  const handleLogout = () => {
    signOutMutation.mutate();
  }

  console.log("user", user)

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
        <div className="flex items-center gap-2 justify-center ">
          {!user && <Button variant="primary-outline" className="" onClick={() => router.push("/sign-in")}><LogIn /><span className="hidden md:block">Sign In</span></Button>}
          {user && <>
            <Button variant="primary-outline" className="" onClick={handleLogout}><LogOut /><span className="hidden md:block">Sign out</span></Button>
            <Button variant="outline" size="" className="rounded-full border-amber-600 text-amber-600 pl-2" isLoading={coinDetailsLoading} absoluteLoader><Image src="/assets/images/coin.png" alt="coin" width={20} height={20} /> {user?.coins}</Button>
            <Button variant="outline" size="icon" className="" isLoading={userDetailsLoading} absoluteLoader>{getInitials(user?.user_name)}</Button>
          </>}
          <ThemeButton />
        </div>
      </div>
    </nav >
  );
};

export default Navbar;
