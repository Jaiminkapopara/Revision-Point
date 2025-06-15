"use client"

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

const layout = ({ children }) => {

    return (
        <>
            <Suspense fallback={<>Loading...</>}>
                {children}
            </Suspense>
        </>
    );
};

export default layout;
