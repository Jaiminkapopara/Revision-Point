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
import { LogIn, LogOut, Menu } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useUser } from "@/contexts/UserProvider";
import { userSignOut } from "@/services/auth.services";
import { QUERY_KEYS } from "@/utils/constants/query-keys";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";

const menuItems = [
  { label: "Home", href: "/" },
  { label: "Previous Year Papers", href: "/papers" },
  { label: "Mock Papers", href: "/mock-papers" },
  { label: "Assessments", href: "/assessment-papers" },
  { label: "Courses", href: "/courses" },
  { label: "Schools", href: "/schools" },
  { label: "Blogs", href: "/blogs" },
  { label: "Games", href: "/games" },
  { label: "Contact", href: "/contact" },
  { label: "Profile", href: "/profile", type: "login" },
  { label: "Admin", href: "/admin", type: "admin" },
]

const Navbar = () => {

  const router = useRouter()
  const pathname = usePathname();
  const { user, setUser } = useUser()

  const [storedUser, setStoredUser] = useState(null);

  // const storedUser = typeof document !== "undefined" ? getCookie("user") : null
  useEffect(() => {
    const userDetail = typeof document !== "undefined" ? localStorage.getItem("user") : null;
    if (userDetail) {
      setStoredUser(JSON.parse(userDetail));
    } else {
      setStoredUser(null)
    }
  }, [router, user]);

  const { data: userDetails, isLoading: userDetailsLoading, error: userDetailsError } = useQuery({
    queryFn: () => getUserById({ userId: storedUser.user_id }),
    queryKey: QUERY_KEYS.USER_DETAILS,
    select: data => data?.data?.result,
    enabled: !!storedUser
  })

  const { data: coinDetails, isLoading: coinDetailsLoading, error: coinDetailsError } = useQuery({
    queryFn: getCoinByUserId,
    queryKey: QUERY_KEYS.COIN_DETAILS,
    select: data => data?.data?.result,
    enabled: !!storedUser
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
      setUser({ ...userDetails, coins: coinDetails?.[0]?.coins })
    }
  }, [userDetails, coinDetails])

  const signOutMutation = useMutation({
    mutationFn: userSignOut,
    onSuccess: () => {
      toastSuccess("Signed out successfully")
      setUser(null)
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      router.push("/");
    },
    onError: (error) => {
      toastError("Error while signing out", error)
    }
  })

  const handleLogout = () => {
    signOutMutation.mutate();
  }

  return (
    <nav className="flex justify-between items-center p-4 w-full">
      <div className="flex items-center justify-between gap-4 w-full max-w-8xl mx-auto">
        <Link href="/"><Image src="/assets/svgs/home/logo-with-name.svg" alt="logo" width={200} height={32} /></Link>
        <div className="items-center gap-4 px-8 w-full justify-start text-md text-muted-foreground xl:flex hidden">
          {menuItems.map((item) => {

            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');

            return item.type === "admin" ? (
              user?.user_type === "admin" && <Link key={item.label} href={item.href} className={cn("hover:text-blue-primary", isActive && "text-blue-primary")}>{item.label}</Link>
            ) : (
              item.type === "login" ? (
                user && <Link key={item.label} href={item.href} className={cn("hover:text-blue-primary", isActive && "text-blue-primary")}>{item.label}</Link>
              ) : (
                <Link key={item.label} href={item.href} className={cn("hover:text-blue-primary", isActive && "text-blue-primary")}>{item.label}</Link>
              )
            )
          })}
        </div>
        <div className="xl:flex hidden items-center gap-2 justify-center ">
          {!user && <Button variant="primary-outline" className="" onClick={() => router.push("/sign-in")}><LogIn /><span className="hidden md:block">Sign In</span></Button>}
          {user && <>
            <Button variant="primary-outline" className="" onClick={handleLogout}><LogOut /><span className="hidden md:block">Sign out</span></Button>
            <Button variant="outline" size="" className="rounded-full border-amber-600 text-amber-600 pl-2" isLoading={coinDetailsLoading} absoluteLoader><Image src="/assets/images/coin.png" alt="coin" width={20} height={20} /> {user?.coins}</Button>
            <Button variant="outline" size="icon" className="" isLoading={userDetailsLoading} absoluteLoader>{getInitials(user?.user_name)}</Button>
          </>}
          <ThemeButton />
        </div>

        <Sheet>
          <SheetTrigger className="xl:hidden block"><Menu /></SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle><Link href="/"><Image src="/assets/svgs/home/logo-with-name.svg" alt="logo" width={200} height={32} /></Link></SheetTitle>
              <SheetDescription className="max-h-[calc(100vh-13rem)] overflow-y-auto">
                <div className="items-start gap-4 p-8 w-full justify-start text-lg font-semibold text-muted-foreground flex flex-col">
                  {menuItems.map((item) => {

                    const isActive = pathname === item.href || pathname.startsWith(item.href + '/');

                    return item.type === "admin" ? (
                      user?.user_type === "admin" && <Link key={item.label} href={item.href} className={cn("hover:text-blue-primary", isActive && "text-blue-primary")}>{item.label}</Link>
                    ) : (
                      item.type === "login" ? (
                        user && <Link key={item.label} href={item.href} className={cn("hover:text-blue-primary", isActive && "text-blue-primary")}>{item.label}</Link>
                      ) : (
                        <Link key={item.label} href={item.href} className={cn("hover:text-blue-primary", isActive && "text-blue-primary")}>{item.label}</Link>
                      )
                    )
                  })}
                </div>
              </SheetDescription>
            </SheetHeader>
            <SheetFooter>
              <div className="flex flex-col items-center gap-2 justify-center">
                <div className="flex items-center justify-between gap-2 w-full">
                  {user && <div className="flex items-center gap-2">
                    <Button variant="outline" size="" className="rounded-full border-amber-600 text-amber-600 pl-2" isLoading={coinDetailsLoading} absoluteLoader><Image src="/assets/images/coin.png" alt="coin" width={20} height={20} /> {user?.coins}</Button>
                    <Button variant="outline" size="icon" className="" isLoading={userDetailsLoading} absoluteLoader>{getInitials(user?.user_name)}</Button>
                  </div>}
                  <ThemeButton />
                </div>

                {user && <Button variant="primary-outline" className="w-full" onClick={handleLogout}><LogOut /><span className="hidden md:block">Sign out</span></Button>}
                {!user && <Button variant="primary-outline" className="w-full" onClick={() => router.push("/sign-in")}><LogIn /><span className="hidden md:block">Sign In</span></Button>}
              </div>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
};

export default Navbar;
