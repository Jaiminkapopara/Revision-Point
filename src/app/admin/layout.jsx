"use client"

import CatLoader from "@/components/loaders/CatLoader";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

const layout = ({ children }) => {

    const pathname = usePathname();
    const router = useRouter();
    const [activeTab, setActiveTab] = useState("education-boards")

    useEffect(() => {
        setActiveTab(pathname.split("/")[2])
    }, [pathname])

    const handleTabChange = (value) => {
        setActiveTab(value)
        router.push(`/admin/${value}`);
    }

    return (
        <>
            <Suspense fallback={<div className="flex justify-center items-center flex-1 w-full h-full"><CatLoader /></div>}>
                <div className="flex flex-col items-center justify-start w-full max-w-7xl mx-auto p-5">
                    <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full flex flex-col items-center">
                        <TabsList className=" rounded-2xl">
                            <TabsTrigger variant="primary" value="schools" className="cursor-pointer">Schools</TabsTrigger>
                            <TabsTrigger variant="primary" value="education-boards" className="cursor-pointer">Education Boards</TabsTrigger>
                            <TabsTrigger variant="primary" value="subjects" className="cursor-pointer">Subjects</TabsTrigger>
                            <TabsTrigger variant="primary" value="topics" className="cursor-pointer">Topics</TabsTrigger>
                            <TabsTrigger variant="primary" value="paper-categories" className="cursor-pointer">Paper Categories</TabsTrigger>
                            <TabsTrigger variant="primary" value="paper-groups" className="cursor-pointer">Paper Groups</TabsTrigger>
                            <TabsTrigger variant="primary" value="academic-papers" className="cursor-pointer">Papers</TabsTrigger>
                            <TabsTrigger variant="primary" value="contacts" className="cursor-pointer">Contacts</TabsTrigger>
                        </TabsList>
                        {children}
                    </Tabs>
                </div>
            </Suspense>
        </>
    );
};

export default layout;
