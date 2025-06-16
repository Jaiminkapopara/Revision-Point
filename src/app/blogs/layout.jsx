"use client"

import CatLoader from "@/components/loaders/CatLoader";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

const layout = ({ children }) => {

    return (
        <>
            <Suspense fallback={<div className="flex justify-center items-center flex-1 w-full h-full"><CatLoader /></div>}>
                {children}
            </Suspense>
        </>
    );
};

export default layout;
