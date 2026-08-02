"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tremor/tremor-tooltip";
import { cn } from "@/lib/utils";
import ShareDialog from "./ShareDialog";
import { SHARE_TYPE_LABELS } from "@/utils/constants/share-constants";

/**
 * Drop-in share control: a button plus the dialog it opens.
 *
 * The dialog is only mounted while open, so a table of 50 rows carries 50
 * buttons and zero dialogs until someone clicks one.
 *
 * @param {string}  resourceType  one of SHARE_RESOURCE_TYPES
 * @param {string}  resourceId
 * @param {string}  [title]       what is being shared
 * @param {string}  [subtitle]
 * @param {boolean} [isLocked]    the sharer has not unlocked this themselves
 * @param {"icon"|"button"} [display]  icon-only for table rows, labelled elsewhere
 */
export function ShareButton({
    resourceType,
    resourceId,
    title,
    subtitle,
    isLocked = false,
    display = "icon",
    label,
    variant = "ghost",
    size,
    className,
    tooltip,
}) {
    const [isOpen, setIsOpen] = useState(false);

    const typeLabel = SHARE_TYPE_LABELS[resourceType] || "link";
    const tooltipText = tooltip || `Share ${typeLabel.toLowerCase()}`;

    // Without a resource there is nothing to point a link at.
    if (!resourceType || !resourceId) return null;

    const trigger =
        display === "icon" ? (
            <Button
                size={size || "icon"}
                type="button"
                variant={variant}
                aria-label={tooltipText}
                className={cn(
                    "rounded-full text-indigo-500 hover:bg-indigo-500/20 hover:text-indigo-600",
                    "dark:text-indigo-400 dark:hover:bg-indigo-700/20 dark:hover:text-indigo-300",
                    className
                )}
                onClick={() => setIsOpen(true)}
            >
                <Share2 className="size-4" />
            </Button>
        ) : (
            <Button
                type="button"
                variant={variant === "ghost" ? "outline" : variant}
                size={size}
                className={cn("gap-2", className)}
                onClick={() => setIsOpen(true)}
            >
                <Share2 className="size-4" />
                {label || "Share"}
            </Button>
        );

    return (
        <>
            {display === "icon" ? <Tooltip content={tooltipText}>{trigger}</Tooltip> : trigger}

            {isOpen && (
                <ShareDialog
                    isOpen={isOpen}
                    onClose={() => setIsOpen(false)}
                    resourceType={resourceType}
                    resourceId={resourceId}
                    title={title}
                    subtitle={subtitle}
                    isLocked={isLocked}
                />
            )}
        </>
    );
}

export default ShareButton;
