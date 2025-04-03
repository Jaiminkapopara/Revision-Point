import React, { useContext, forwardRef } from "react"
import * as TabsPrimitives from "@radix-ui/react-tabs"
import { cva } from "class-variance-authority"

import { cn, focusRing } from "@/lib/utils";

const Tabs = (props) => {
    return <TabsPrimitives.Root {...props} />
}

Tabs.displayName = "Tabs"

const tabsListVariants = cva(
    "flex items-center justify-start",
    {
        variants: {
            variant: {
                line: "border-b px-2 border-gray-200 dark:border-gray-800",
                solid: "inline-flex justify-center rounded-md p-1 bg-gray-100 dark:bg-gray-900",
            },
        },
        defaultVariants: {
            variant: "line",
        },
    }
)

const TabsList = forwardRef(
    ({ className, variant, ...props }, forwardedRef) => (
        <TabsPrimitives.List
            ref={forwardedRef}
            className={cn(tabsListVariants({ variant }), className)}
            {...props}
        />
    )
)

TabsList.displayName = "TabsList"

const tabsTriggerVariants = cva(
    "items-center justify-center whitespace-nowrap text-sm font-medium transition-all data-[disabled]:pointer-events-none",
    {
        variants: {
            variant: {
                line: [
                    "-mb-px border-b-2 border-transparent px-3 py-1.5",
                    "text-gray-500 dark:text-gray-500",
                    "hover:text-gray-700 hover:dark:text-gray-400 hover:bg-gray-100 hover:dark:bg-gray-800 hover:rounded",
                    "hover: hover:dark:border-gray-400",
                    "data-[state=active]:border-primary data-[state=active]:text-primary",
                    "data-[state=active]:dark:border-primary data-[state=active]:dark:text-primary",
                    "data-[disabled]:text-gray-300 data-[disabled]:dark:text-gray-700",
                ],
                solid: [
                    "inline-flex rounded-sm px-3 py-1 ring-1 ring-inset",
                    "text-gray-500 dark:text-gray-400",
                    "hover:text-gray-700 hover:dark:text-gray-200",
                    "ring-transparent",
                    "data-[state=active]:bg-white data-[state=active]:text-gray-900 data-[state=active]:shadow",
                    "data-[state=active]:dark:bg-gray-950 data-[state=active]:dark:text-gray-50",
                    "data-[disabled]:text-gray-400 data-[disabled]:opacity-50 data-[disabled]:dark:text-gray-600",
                ],
            },
        },
        defaultVariants: {
            variant: "line",
        },
    }
)

const TabsTrigger = forwardRef(
    ({ className, variant, ...props }, forwardedRef) => (
        <TabsPrimitives.Trigger
            ref={forwardedRef}
            className={cn(tabsTriggerVariants({ variant }), focusRing, className)}
            {...props}
        />
    )
)

TabsTrigger.displayName = "TabsTrigger"

const TabsContent = forwardRef(
    ({ className, ...props }, forwardedRef) => (
        <TabsPrimitives.Content
            ref={forwardedRef}
            className={cn("outline-none", focusRing, className)}
            {...props}
        />
    )
)

TabsContent.displayName = "TabsContent"

export { Tabs, TabsContent, TabsList, TabsTrigger }
