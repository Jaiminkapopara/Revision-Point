"use client"

import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"

import { cn } from "@/lib/utils"
import { cva } from "class-variance-authority";

const TabsTriggerVariants = cva(
  "data-[state=active]:bg-background data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring inline-flex items-center justify-center gap-2 rounded-md px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-xs data-[state=active]:rounded-sm",
        team: "border-b hover:bg-muted hover:rounded-xs py-2 data-[state=active]:rounded-sm",
        sliding:
          "rounded-xs relative data-[state=active]:text-primary data-[state=active]:shadow-primary data-[state=active]:focus:relative hover:bg-muted data-[state=active]:rounded-sm",
        underline: "relative data-[state=active]:text-primary overflow-hidden rounded-none border border-border py-2 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 first:rounded-s last:rounded-e data-[state=active]:bg-primary/10 data-[state=active]:after:bg-primary",
        primary: "rounded-xl relative data-[state=active]:bg-blue-primary data-[state=active]:text-white data-[state=active]:focus:relative hover:bg-blue-primary/10 data-[state=active]:rounded-xl",
      },
      color: {
        red: "text-red-500 dark:text-red-600 border-red-500 data-[state=active]:bg-red-200 data-[state=active]:text-red-700 dark:data-[state=active]:bg-red-600/20 dark:data-[state=active]:text-red-500",
        orange: "text-orange-500 dark:text-orange-600 border-orange-500 data-[state=active]:bg-orange-200 data-[state=active]:text-orange-700 dark:data-[state=active]:bg-orange-600/20 dark:data-[state=active]:text-orange-500",
        amber: "text-amber-500 dark:text-amber-600 border-amber-500 data-[state=active]:bg-amber-200 data-[state=active]:text-amber-700 dark:data-[state=active]:bg-amber-600/20 dark:data-[state=active]:text-amber-500",
        yellow: "text-yellow-500 dark:text-yellow-600 border-yellow-500 data-[state=active]:bg-yellow-200 data-[state=active]:text-yellow-700 dark:data-[state=active]:bg-yellow-600/20 dark:data-[state=active]:text-yellow-500",
        lime: "text-lime-500 dark:text-lime-600 border-lime-500 data-[state=active]:bg-lime-200 data-[state=active]:text-lime-700 dark:data-[state=active]:bg-lime-600/20 dark:data-[state=active]:text-lime-500",
        green: "text-green-500 dark:text-green-600 border-green-500 data-[state=active]:bg-green-200 data-[state=active]:text-green-700 dark:data-[state=active]:bg-green-600/20 dark:data-[state=active]:text-green-500",
        emerald: "text-emerald-500 dark:text-emerald-600 border-emerald-500 data-[state=active]:bg-emerald-200 data-[state=active]:text-emerald-700 dark:data-[state=active]:bg-emerald-600/20 dark:data-[state=active]:text-emerald-500",
        teal: "text-teal-500 dark:text-teal-600 border-teal-500 data-[state=active]:bg-teal-200 data-[state=active]:text-teal-700 dark:data-[state=active]:bg-teal-600/20 dark:data-[state=active]:text-teal-500",
        cyan: "text-cyan-500 dark:text-cyan-600 border-cyan-500 data-[state=active]:bg-cyan-200 data-[state=active]:text-cyan-700 dark:data-[state=active]:bg-cyan-600/20 dark:data-[state=active]:text-cyan-500",
        sky: "text-sky-500 dark:text-sky-600 border-sky-500 data-[state=active]:bg-sky-200 data-[state=active]:text-sky-700 dark:data-[state=active]:bg-sky-600/20 dark:data-[state=active]:text-sky-500",
        blue: "text-blue-500 dark:text-blue-600 border-blue-500 data-[state=active]:bg-blue-200 data-[state=active]:text-blue-700 dark:data-[state=active]:bg-blue-600/20 dark:data-[state=active]:text-blue-500",
        indigo: "text-indigo-500 dark:text-indigo-600 border-indigo-500 data-[state=active]:bg-indigo-200 data-[state=active]:text-indigo-700 dark:data-[state=active]:bg-indigo-600/20 dark:data-[state=active]:text-indigo-500",
        violet: "text-violet-500 dark:text-violet-600 border-violet-500 data-[state=active]:bg-violet-200 data-[state=active]:text-violet-700 dark:data-[state=active]:bg-violet-600/20 dark:data-[state=active]:text-violet-500",
        purple: "text-purple-500 dark:text-purple-600 border-purple-500 data-[state=active]:bg-purple-200 data-[state=active]:text-purple-700 dark:data-[state=active]:bg-purple-600/20 dark:data-[state=active]:text-purple-500",
        fuchsia: "text-fuchsia-500 dark:text-fuchsia-600 border-fuchsia-500 data-[state=active]:bg-fuchsia-200 data-[state=active]:text-fuchsia-700 dark:data-[state=active]:bg-fuchsia-600/20 dark:data-[state=active]:text-fuchsia-500",
        pink: "text-pink-500 dark:text-pink-600 border-pink-500 data-[state=active]:bg-pink-200 data-[state=active]:text-pink-700 dark:data-[state=active]:bg-pink-600/20 dark:data-[state=active]:text-pink-500",
        rose: "text-rose-500 dark:text-rose-600 border-rose-500 data-[state=active]:bg-rose-200 data-[state=active]:text-rose-700 dark:data-[state=active]:bg-rose-600/20 dark:data-[state=active]:text-rose-500",
        slate: "text-slate-500 dark:text-slate-600 border-slate-500 data-[state=active]:bg-slate-200 data-[state=active]:text-slate-700 dark:data-[state=active]:bg-slate-600/20 dark:data-[state=active]:text-slate-500",
        gray: "text-gray-500 dark:text-gray-600 border-gray-500 data-[state=active]:bg-gray-200 data-[state=active]:text-gray-700 dark:data-[state=active]:bg-gray-600/20 dark:data-[state=active]:text-gray-500",
        zinc: "text-zinc-500 dark:text-zinc-600 border-zinc-500 data-[state=active]:bg-zinc-200 data-[state=active]:text-zinc-700 dark:data-[state=active]:bg-zinc-600/20 dark:data-[state=active]:text-zinc-500",
        neutral: "text-neutral-500 dark:text-neutral-600 border-neutral-500 data-[state=active]:bg-neutral-200 data-[state=active]:text-neutral-700 dark:data-[state=active]:bg-neutral-600/20 dark:data-[state=active]:text-neutral-500",
        stone: "text-stone-500 dark:text-stone-600 border-stone-500 data-[state=active]:bg-stone-200 data-[state=active]:text-stone-700 dark:data-[state=active]:bg-stone-600/20 dark:data-[state=active]:text-stone-500",
        plum: "text-plum-500 dark:text-plum-600 border-plum-500 data-[state=active]:bg-plum-200 data-[state=active]:text-plum-700 dark:data-[state=active]:bg-plum-600/20 dark:data-[state=active]:text-plum-500",
        berry: "text-berry-500 dark:text-berry-600 border-berry-500 data-[state=active]:bg-berry-200 data-[state=active]:text-berry-700 dark:data-[state=active]:bg-berry-600/20 dark:data-[state=active]:text-berry-500",
        blueGray: "text-blueGray-500 dark:text-blueGray-600 border-blueGray-500 data-[state=active]:bg-blueGray-200 data-[state=active]:text-blueGray-700 dark:data-[state=active]:bg-blueGray-600/20 dark:data-[state=active]:text-blueGray-500",
        brown: "text-brown-500 dark:text-brown-600 border-brown-500 data-[state=active]:bg-brown-200 data-[state=active]:text-brown-700 dark:data-[state=active]:bg-brown-600/20 dark:data-[state=active]:text-brown-500",
        lightBlue: "text-lightBlue-500 dark:text-lightBlue-600 border-lightBlue-500 data-[state=active]:bg-lightBlue-200 data-[state=active]:text-lightBlue-700 dark:data-[state=active]:bg-lightBlue-600/20 dark:data-[state=active]:text-lightBlue-500",
        lightGreen: "text-lightGreen-500 dark:text-lightGreen-600 border-lightGreen-500 data-[state=active]:bg-lightGreen-200 data-[state=active]:text-lightGreen-700 dark:data-[state=active]:bg-lightGreen-600/20 dark:data-[state=active]:text-lightGreen-500",
        deepOrange: "text-deepOrange-500 dark:text-deepOrange-600 border-deepOrange-500 data-[state=active]:bg-deepOrange-200 data-[state=active]:text-deepOrange-700 dark:data-[state=active]:bg-deepOrange-600/20 dark:data-[state=active]:text-deepOrange-500",
        lightOrange: "text-lightOrange-500 dark:text-lightOrange-600 border-lightOrange-500 data-[state=active]:bg-lightOrange-200 data-[state=active]:text-lightOrange-700 dark:data-[state=active]:bg-lightOrange-600/20 dark:data-[state=active]:text-lightOrange-500",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Tabs({
  className,
  ...props
}) {
  return (
    (<TabsPrimitive.Root
      data-slot="tabs"
      className={cn("flex flex-col gap-2", className)}
      {...props} />)
  );
}

function TabsList({
  className,
  ...props
}) {
  return (
    (<TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        "bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-lg p-1",
        className
      )}
      {...props} />)
  );
}

function TabsTrigger({
  className,
  variant,
  color,
  ...props
}) {
  return (
    (<TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        TabsTriggerVariants({ variant, color }),
        className
      )}
      {...props} />)
  );
}

function TabsContent({
  className,
  ...props
}) {
  return (
    (<TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 outline-none", className)}
      {...props} />)
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent }
