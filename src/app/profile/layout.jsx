"use client"

import CatLoader from "@/components/loaders/CatLoader";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUser } from "@/contexts/UserProvider";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

const layout = ({ children }) => {

    const pathname = usePathname();
    const router = useRouter();
    const { user } = useUser()

    const [activeTab, setActiveTab] = useState("papers")

    useEffect(() => {
        setActiveTab(pathname.split("/")[2])
    }, [pathname])

    const handleTabChange = (value) => {
        setActiveTab(value)
        router.push(`/profile/${value}`);
    }

    return (
        <div className="relative">
            <div className="bg-blue-tertiary absolute top-0 w-full h-50 -z-1"></div>
            <Suspense fallback={<div className="flex justify-center items-center flex-1 w-full h-full"><CatLoader /></div>}>
                <div className="flex flex-col items-center justify-start w-full max-w-7xl mx-auto p-5 pt-10 z-1">
                    <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full flex flex-col items-center gap-10">
                        <Card className="w-full shadow-lg">
                            <CardContent className="flex flex-col items-center gap-10">
                                <div className="flex gap-4 items-center justify-start w-full">
                                    <Avatar className="size-20">
                                        <AvatarImage src="https://github.com/shadcn.png" />
                                        <AvatarFallback>CN</AvatarFallback>
                                    </Avatar>
                                    <div className="flex flex-col gap-1">
                                        <h1 className="text-2xl font-bold">{user?.first_name + " " + user?.last_name} ({user?.user_name})</h1>
                                        <p className="text-muted-foreground text-md">{user?.email}</p>
                                    </div>
                                </div>
                                <TabsList className="w-full grid grid-cols-3 md:grid-cols-4 lg:grid-cols-7 rounded-2xl">
                                    {/* <TabsTrigger variant="primary" value="dashboard" className="cursor-pointer">Dashboard</TabsTrigger> */}
                                    <TabsTrigger variant="primary" value="papers" className="cursor-pointer">Papers</TabsTrigger>
                                    <TabsTrigger variant="primary" value="paper-attempts" className="cursor-pointer">Paper Attempts</TabsTrigger>
                                    <TabsTrigger variant="primary" value="paper-bookmarks" className="cursor-pointer">Paper Bookmarks</TabsTrigger>
                                    <TabsTrigger variant="primary" value="question-bookmarks" className="cursor-pointer">Question Bookmarks</TabsTrigger>
                                    <TabsTrigger variant="primary" value="purchase-history" className="cursor-pointer">Purchase History</TabsTrigger>
                                    <TabsTrigger variant="primary" value="coins" className="cursor-pointer">Coins</TabsTrigger>
                                    <TabsTrigger variant="primary" value="shared-links" className="cursor-pointer">Shared Links</TabsTrigger>
                                </TabsList>
                            </CardContent>
                        </Card>
                        {children}
                    </Tabs>
                </div>
            </Suspense>
        </div>
    );
};

export default layout;
