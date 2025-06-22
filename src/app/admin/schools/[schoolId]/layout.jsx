"use client"

import CatLoader from "@/components/loaders/CatLoader";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";

const layout = ({ children }) => {

    const pathname = usePathname();
    const router = useRouter();
    const { schoolId } = useParams();

    const [activeTab, setActiveTab] = useState("exam")

    useEffect(() => {
        setActiveTab(pathname.split("/")[4])
    }, [pathname])

    const handleTabChange = (value) => {
        setActiveTab(value)
        router.push(`/admin/schools/${schoolId}/${value}`);
    }

    console.log("activeTab", activeTab)

    return (
        <div className="relative">
            <Suspense fallback={<div className="flex justify-center items-center flex-1 w-full h-full"><CatLoader /></div>}>
                <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full flex flex-col items-center gap-6">
                    <TabsList className="w-full grid grid-cols-3 rounded-2xl">
                        <TabsTrigger variant="default" value="exam" className="cursor-pointer">Exams</TabsTrigger>
                        <TabsTrigger variant="default" value="interview-tips" className="cursor-pointer">Interview Tips</TabsTrigger>
                        <TabsTrigger variant="default" value="faqs" className="cursor-pointer">FAQs</TabsTrigger>
                    </TabsList>
                    {children}
                </Tabs>
            </Suspense>
        </div>
    );
};

export default layout;
