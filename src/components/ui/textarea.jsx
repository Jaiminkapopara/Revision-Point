import * as React from "react"

import { cn } from "@/lib/utils"
import { tv } from "tailwind-variants";

const textareaVariants = tv({
  base: "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
  variants: {
    variant: {
      default: "focus-visible:border-ring",
      ring: "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      ringShadow: "hover:border-primary/70 focus-visible:border-primary focus-visible:hover:border-primary focus-visible:ring-2 focus-visible:ring-primary/20",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

function Textarea({
  className,
  variant,
  ...props
}) {
  return (
    (<textarea
      data-slot="textarea"
      className={cn(
        textareaVariants({ variant }),
        className
      )}
      {...props} />)
  );
}

export { Textarea }
