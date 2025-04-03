"use client"

import * as React from "react"
import * as PopoverPrimitive from "@radix-ui/react-popover"

import { cn } from "@/lib/utils"
import { X } from "lucide-react";

function Popover({
  ...props
}) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}

function PopoverTrigger({
  ...props
}) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}

function PopoverContent({
  className,
  align = "center",
  sideOffset = 4,
  showArrow,
  arrowClassname,
  showClose,
  closeButtonClassName,
  ...props
}) {
  return (
    (<PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-72 rounded-md border p-4 shadow-md outline-hidden",
          className
        )}
        {...props} >
          {props.children}
      {showClose && (
        <PopoverPrimitive.Close className={cn("absolute top-1.5 right-1.5 text-red-400 hover:text-red-600 hover:bg-red-100 rounded p-1 cursor-pointer", closeButtonClassName)}>
          <X className="size-4" />
          <span className="sr-only">Close</span>
        </PopoverPrimitive.Close>
      )}
      {showArrow && (
        <PopoverPrimitive.Arrow style={{
          fill: 'var(--color-popover)',
          filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.15)) drop-shadow(0 0 1px rgba(0, 0, 0, 0.1))',
          clipPath: 'inset(0 -10px -10px -10px)',
        }} className={cn("w-4 h-2.5 absolute -top-0.5 transform translate-x-[-50%]", arrowClassname)} />
      )}
        </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>)
  );
}

function PopoverAnchor({
  ...props
}) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />;
}

export { Popover, PopoverTrigger, PopoverContent, PopoverAnchor }
