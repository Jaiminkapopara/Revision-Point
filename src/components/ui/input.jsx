import * as React from "react"

import { cn } from "@/lib/utils"
import { tv } from "tailwind-variants"

const inputVariants = tv({
  variants: {
    variant: {
      default: "focus-visible:border-ring",
      ring: "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      ringShadow: "hover:border-primary/70 focus-visible:border-primary focus-visible:hover:border-primary focus-visible:ring-2 focus-visible:ring-primary/20",
      none: ""
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

function Input({
  className,
  type,
  variant,
  ...props
}) {
  return (
    (<input
      type={type}
      data-slot="input"
      className={cn(
        "border-input file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        inputVariants({ variant }),
        className
      )}
      {...props} />)
  );
}

export { Input }
