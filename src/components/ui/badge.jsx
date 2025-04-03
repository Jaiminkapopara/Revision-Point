import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-auto",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        destructive:
          "border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40",
        outline:
          "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
        none: 'border-transparent'
      },
      color: {
        red: 'bg-red-500 text-primary-foreground dark:bg-red-600',
        green: 'bg-green-500 text-primary-foreground dark:bg-green-600',
        yellow: 'bg-yellow-500 text-primary-foreground dark:bg-yellow-600',
        blue: 'bg-blue-500 text-primary-foreground dark:bg-blue-600',
        orange: 'bg-orange-500 text-primary-foreground dark:bg-orange-600',
        purple: 'bg-purple-500 text-primary-foreground dark:bg-purple-600',
        pink: 'bg-pink-500 text-primary-foreground dark:bg-pink-600',
        gray: 'bg-gray-500 text-primary-foreground dark:bg-gray-600',
        teal: 'bg-teal-500 text-primary-foreground dark:bg-teal-600',
        lime: 'bg-lime-500 text-primary-foreground dark:bg-lime-600',
        emerald: 'bg-emerald-500 text-primary-foreground dark:bg-emerald-600',
        indigo: 'bg-indigo-500 text-primary-foreground dark:bg-indigo-600',
        fuchsia: 'bg-fuchsia-500 text-primary-foreground dark:bg-fuchsia-600',
        rose: 'bg-rose-500 text-primary-foreground dark:bg-rose-600',
        cyan: 'bg-cyan-500 text-primary-foreground dark:bg-cyan-600',
        violet: 'bg-violet-500 text-primary-foreground dark:bg-violet-600',
      }
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant,
  color,
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot : "span"

  return (
    (<Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant, color }), className)}
      {...props} />)
  );
}

export { Badge, badgeVariants }
