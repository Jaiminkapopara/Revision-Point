"use client";

import { useEffect, useMemo, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Check, Copy, Link2, Loader2, Lock, Share2, ShieldCheck, TriangleAlert } from "lucide-react";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { toastError, toastSuccess } from "@/utils/toast.utils";
import { createShareLink } from "@/services/shares.services";
import {
    SHARE_EXPIRY_OPTIONS,
    SHARE_QUERY_KEYS,
    SHARE_RESOURCE_TYPES,
    SHARE_TYPE_LABELS,
} from "@/utils/constants/share-constants";
import {
    buildShareMessage,
    buildShareUrl,
    buildSocialShareTargets,
    copyToClipboard,
    shareViaNativeSheet,
} from "@/lib/share";

/**
 * The one share sheet for the whole product.
 *
 * A link is only minted when the dialog is actually opened — mounting a share
 * button on every row of a table must not create hundreds of links.
 *
 * @param {boolean}  isOpen
 * @param {Function} onClose
 * @param {string}   resourceType  one of SHARE_RESOURCE_TYPES
 * @param {string}   resourceId
 * @param {string}   [title]       what is being shared, for the preview and message
 * @param {string}   [subtitle]
 * @param {boolean}  [isLocked]    true when the sharer has not bought this themselves
 */
export function ShareDialog({
    isOpen,
    onClose,
    resourceType,
    resourceId,
    title,
    subtitle,
    isLocked = false,
}) {
    const queryClient = useQueryClient();

    const [shareLink, setShareLink] = useState(null);
    const [expiresInDays, setExpiresInDays] = useState("");
    const [copied, setCopied] = useState(false);

    const typeLabel = SHARE_TYPE_LABELS[resourceType] || "Link";

    const createLink = useMutation({
        mutationFn: createShareLink,
        onSuccess: (response) => {
            setShareLink(response?.data?.result || null);
            queryClient.invalidateQueries({ queryKey: SHARE_QUERY_KEYS.MY_SHARE_LINKS });
        },
        onError: (error) => {
            toastError("Could not create the share link", error);
        },
    });

    // `createLink` is intentionally not a dependency: react-query mutation
    // objects are new on every render, so including it would re-mint the link
    // in a loop.
    useEffect(() => {
        if (!isOpen || !resourceType || !resourceId) return;

        setCopied(false);
        setShareLink(null);
        setExpiresInDays("");

        createLink.mutate({ body: { resource_type: resourceType, resource_id: resourceId } });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen, resourceType, resourceId]);

    const shareUrl = useMemo(() => buildShareUrl(shareLink?.sharePath), [shareLink?.sharePath]);

    const shareMessage = useMemo(
        () => buildShareMessage({ resourceType, title: title || shareLink?.title }),
        [resourceType, title, shareLink?.title]
    );

    const socialTargets = useMemo(
        () => buildSocialShareTargets({ url: shareUrl, message: shareMessage }),
        [shareUrl, shareMessage]
    );

    const handleCopy = async () => {
        const ok = await copyToClipboard(shareUrl);
        if (!ok) {
            toastError("Could not copy the link", { err: { error: "Copy the link manually from the box above." } });
            return;
        }
        setCopied(true);
        toastSuccess("Link copied");
        setTimeout(() => setCopied(false), 2000);
    };

    const handleNativeShare = async () => {
        const outcome = await shareViaNativeSheet({ url: shareUrl, title: title || typeLabel, text: shareMessage });
        // A cancelled share sheet is the user changing their mind, not a
        // failure — copying behind their back would be a surprise.
        if (outcome === "unsupported") await handleCopy();
    };

    /**
     * Re-mint with an expiry. The old link stays valid until it is revoked, so
     * anything already pasted into a chat keeps working.
     *
     * Radix Select cannot carry an empty string as a value, so "never expires"
     * travels as the "never" sentinel and is turned back into "no expiry" here.
     */
    const handleExpiryChange = (value) => {
        const days = value === "never" ? "" : value;
        setExpiresInDays(days);
        setCopied(false);
        createLink.mutate({
            body: {
                resource_type: resourceType,
                resource_id: resourceId,
                ...(days ? { expires_in_days: Number(days) } : {}),
            },
        });
    };

    const isBusy = createLink.isPending;

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose?.()}>
            <DialogContent className="sm:max-w-xl">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Share2 className="size-5 text-blue-primary" />
                        Share this {typeLabel.toLowerCase()}
                    </DialogTitle>
                    <DialogDescription>
                        Anyone with this link can open a preview — no account needed.
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-5">
                    {(title || subtitle) && (
                        <div className="rounded-lg border bg-muted/40 p-3">
                            <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                    <p className="truncate font-medium">{title}</p>
                                    {subtitle && <p className="truncate text-sm text-muted-foreground">{subtitle}</p>}
                                </div>
                                <Badge variant="outline" className="shrink-0">{typeLabel}</Badge>
                            </div>
                        </div>
                    )}

                    <div className="space-y-2">
                        <Label htmlFor="share-url">Link</Label>
                        <div className="flex gap-2">
                            <div className="relative flex-1">
                                <Link2 className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    id="share-url"
                                    readOnly
                                    value={isBusy ? "Creating your link…" : shareUrl}
                                    onFocus={(event) => event.target.select()}
                                    className="pl-9 font-mono text-xs sm:text-sm"
                                />
                            </div>
                            <Button
                                type="button"
                                variant={copied ? "outline" : "default"}
                                onClick={handleCopy}
                                disabled={isBusy || !shareUrl}
                                className="shrink-0"
                            >
                                {isBusy ? (
                                    <Loader2 className="size-4 animate-spin" />
                                ) : copied ? (
                                    <Check className="size-4" />
                                ) : (
                                    <Copy className="size-4" />
                                )}
                                <span className="ml-2 hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
                            </Button>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label>Share via</Label>
                        <div className="flex flex-wrap gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={handleNativeShare}
                                disabled={isBusy || !shareUrl}
                                className="hover:border-blue-primary/60"
                            >
                                <Share2 className="size-4" />
                                <span className="ml-2">More…</span>
                            </Button>
                            {socialTargets.map((target) => (
                                <Button
                                    key={target.key}
                                    asChild={!isBusy && Boolean(shareUrl)}
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    disabled={isBusy || !shareUrl}
                                    className={cn("transition-colors", target.className)}
                                >
                                    {!isBusy && shareUrl ? (
                                        <a href={target.href} target="_blank" rel="noopener noreferrer">
                                            {target.label}
                                        </a>
                                    ) : (
                                        <span>{target.label}</span>
                                    )}
                                </Button>
                            ))}
                        </div>
                    </div>

                    <div className="grid gap-2 sm:grid-cols-2 sm:items-end">
                        <div className="space-y-2">
                            <Label htmlFor="share-expiry">Link expiry</Label>
                            <Select
                                value={expiresInDays || "never"}
                                onValueChange={handleExpiryChange}
                                disabled={isBusy}
                            >
                                <SelectTrigger id="share-expiry" className="w-full">
                                    <SelectValue placeholder="Never expires" />
                                </SelectTrigger>
                                <SelectContent>
                                    {SHARE_EXPIRY_OPTIONS.map((option) => (
                                        <SelectItem key={option.value || "never"} value={option.value || "never"}>
                                            {option.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <p className="text-xs text-muted-foreground sm:pb-2.5">
                            You can turn this link off at any time from{" "}
                            <span className="font-medium text-foreground">Profile → Shared links</span>.
                        </p>
                    </div>

                    <div className="flex items-start gap-2 rounded-md bg-muted/50 p-3 text-sm text-muted-foreground">
                        {resourceType === SHARE_RESOURCE_TYPES.ATTEMPT ? (
                            <>
                                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                                <p>
                                    The page shows your score and topic breakdown. It never shows your answers, your
                                    email, or anything else from your account.
                                </p>
                            </>
                        ) : isLocked ? (
                            <>
                                <TriangleAlert className="mt-0.5 size-4 shrink-0 text-amber-500" />
                                <p>
                                    You haven&apos;t unlocked this yet — you can still share it. Your friend will see the
                                    same free preview you do.
                                </p>
                            </>
                        ) : (
                            <>
                                <Lock className="mt-0.5 size-4 shrink-0 text-blue-primary" />
                                <p>
                                    Sharing is safe: the link opens a preview with a few sample questions. Answers and
                                    solutions stay locked, so this never gives away paid content.
                                </p>
                            </>
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}

export default ShareDialog;
