import React from "react"
import * as DialogPrimitives from "@radix-ui/react-dialog"

import { cn } from "@/lib/utils"
import { X } from "lucide-react"
import { tv } from "tailwind-variants"

const Dialog = (props) => {
    return <DialogPrimitives.Root {...props} />
}
Dialog.displayName = "Dialog"

const DialogTrigger = DialogPrimitives.Trigger

DialogTrigger.displayName = "DialogTrigger"

const DialogClose = DialogPrimitives.Close

DialogClose.displayName = "DialogClose"

const DialogPortal = DialogPrimitives.Portal

DialogPortal.displayName = "DialogPortal"

const overlay = tv({
    base: [
        "fixed inset-0 z-50 bg-black/70 fade-in animate-in duration-200 ease-out overflow-y-auto max-h-screen grid",
        "data-[state=closed]:fade-out data-[state=closed]:animate-out data-[state=closed]:duration-150 data-[state=closed]:ease-in",
    ],
    variants: {
        position: {
            start: "items-start place-items-center py-12",
            center: "place-items-center",
            end: "items-end py-12",
        },
    },
    defaultVariants: {
        position: "center",
    },
})

const DialogOverlay = React.forwardRef(({ className, position, ...props }, forwardedRef) => {
    return (
        <DialogPrimitives.Overlay
            ref={forwardedRef}
            className={cn(
                overlay({ position: position }),
                className
            )}
            {...props}
        />
    )
})

DialogOverlay.displayName = "DialogOverlay"

const content = tv({
    base: [
        "z-50 relative grid w-full gap-1 bg-background p-0 shadow-lg fade-in slide-in-from-bottom animate-in duration-200 ease-out sm:zoom-in-95 sm:slide-in-from-bottom-0 sm:rounded-lg border",
        // "data-[state=closed]:slide-out-to-top-10 data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=closed]:ease-in border",],
        ["data-[state=closed]:slide-out-to-bottom sm:data-[state=closed]:slide-out-to-bottom-0 sm:data-[state=closed]:zoom-out-95 data-[state=closed]:animate-out data-[state=closed]:duration-200 data-[state=closed]:ease-in"]
    ],
    variants: {
        outsideClick: {
            true: "!scale-[.98]",
        },
        size: {
            xs: "sm:max-w-xs",
            sm: "sm:max-w-sm",
            md: "sm:max-w-md",
            lg: "sm:max-w-lg",
            xl: "sm:max-w-xl",
            "2xl": "sm:max-w-2xl",
            "3xl": "sm:max-w-3xl",
            "4xl": "sm:max-w-4xl",
            "5xl": "sm:max-w-5xl",
            "6xl": "sm:max-w-6xl",
        },
    },
    defaultVariants: {
        size: "lg",
    },
})

const DialogContent = React.forwardRef(({ className, overlayClassName, showClose = true, stopOutsideClick, size, position, ...props }, forwardedRef) => {
    const [outsideClick, setOutsideClick] = React.useState(false);
    const handleInteractOutside = (e) => {
        e.preventDefault();
        setOutsideClick(true);
        setTimeout(() => setOutsideClick(false), 100);
    };
    return (
        <DialogPortal className='overflow-y-auto'>
            <DialogOverlay className={overlayClassName} position={position}>
                <DialogPrimitives.Content
                    ref={forwardedRef}
                    onInteractOutside={(e) => stopOutsideClick && handleInteractOutside(e)}
                    className={cn(
                        content({ size, className }),
                        outsideClick && "!scale-[.98]",
                    )}
                    {...props}
                >
                    {props.children}
                    {showClose && <DialogPrimitives.Close className="absolute p-1 text-red-500 hover:text-red-500/90 hover:bg-red-500/20 rounded-sm right-3 top-3 opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none">
                        <X className="h-4 w-4" />
                        <span className="sr-only">Close</span>
                    </DialogPrimitives.Close>}
                </DialogPrimitives.Content>
            </DialogOverlay>
        </DialogPortal>
    )
})

DialogContent.displayName = "DialogContent"

const DialogHeader = ({ className, ...props }) => {
    return <div className={cn("flex flex-col gap-y-1 p-4 border-b", className)} {...props} />
}

DialogHeader.displayName = "DialogHeader"

const DialogTitle = React.forwardRef(({ className, ...props }, forwardedRef) => (
    <DialogPrimitives.Title
        ref={forwardedRef}
        className={cn(
            // base
            "text-lg font-semibold mb-0",
            // text color
            "text-gray-900 dark:text-gray-50",
            className,
        )}
        {...props}
    />
))

DialogTitle.displayName = "DialogTitle"

const DialogDescription = React.forwardRef(({ className, ...props }, forwardedRef) => {
    return (
        <DialogPrimitives.Description
            ref={forwardedRef}
            className={cn("text-gray-500 dark:text-gray-500", className)}
            {...props}
        />
    )
})

DialogDescription.displayName = "DialogDescription"

const DialogFooter = ({ className, ...props }) => {
    return (
        <div
            className={cn(
                "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
                className,
            )}
            {...props}
        />
    )
}

DialogFooter.displayName = "DialogFooter"

export {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
}