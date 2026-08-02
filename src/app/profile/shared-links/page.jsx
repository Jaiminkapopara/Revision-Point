"use client";

import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { BarChart3, Check, Copy, Eye, Link2, Share2, Trash2 } from "lucide-react";

import { TabsContent } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import CatLoader from "@/components/loaders/CatLoader";
import { Tooltip } from "@/components/ui/tremor/tremor-tooltip";
import { cn } from "@/lib/utils";
import { toastError, toastSuccess } from "@/utils/toast.utils";
import { getMyShareLinks, revokeShareLink } from "@/services/shares.services";
import { SHARE_QUERY_KEYS, SHARE_TYPE_LABELS } from "@/utils/constants/share-constants";
import { buildShareUrl, copyToClipboard, formatExpiry } from "@/lib/share";

const TYPE_BADGE_COLORS = {
    paper: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
    question: "bg-purple-500/15 text-purple-600 dark:text-purple-400",
    paper_group: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400",
    paper_category: "bg-teal-500/15 text-teal-600 dark:text-teal-400",
    attempt: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
};

/**
 * Every link this user has ever created, with its reach and an off switch.
 *
 * Revoking is the user's control over something they put into the world, so it
 * lives here rather than being buried in the share dialog.
 */
const SharedLinksPage = () => {
    const queryClient = useQueryClient();
    const [copiedId, setCopiedId] = useState(null);

    const { data: shareLinks, isLoading, error } = useQuery({
        queryKey: SHARE_QUERY_KEYS.MY_SHARE_LINKS,
        queryFn: () => getMyShareLinks(),
        select: (response) => response?.data?.result,
    });

    useEffect(() => {
        if (error) toastError("Error while fetching your shared links", error);
    }, [error]);

    const revokeMutation = useMutation({
        mutationFn: revokeShareLink,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: SHARE_QUERY_KEYS.MY_SHARE_LINKS });
            toastSuccess("Share link turned off");
        },
        onError: (mutationError) => {
            toastError("Error while turning off the share link", mutationError);
        },
    });

    const handleCopy = async (link) => {
        const ok = await copyToClipboard(buildShareUrl(link.sharePath));
        if (!ok) {
            toastError("Could not copy the link", { err: { error: "Please copy it manually." } });
            return;
        }
        setCopiedId(link.shareId);
        toastSuccess("Link copied");
        setTimeout(() => setCopiedId(null), 2000);
    };

    const totalViews = (shareLinks || []).reduce((sum, link) => sum + Number(link.viewCount || 0), 0);
    const liveCount = (shareLinks || []).filter((link) => link.isLive).length;

    return (
        <TabsContent value="shared-links" className="w-full">
            <div className="mx-auto w-full max-w-[96dvw] space-y-4 p-5 md:max-w-[98dvw] md:p-10 xl:max-w-7xl">
                {isLoading ? (
                    <div className="flex items-center justify-center">
                        <CatLoader />
                    </div>
                ) : !shareLinks?.length ? (
                    <Card>
                        <CardContent className="flex flex-col items-center gap-3 p-12 text-center">
                            <div className="flex size-14 items-center justify-center rounded-full bg-muted">
                                <Share2 className="size-6 text-muted-foreground" />
                            </div>
                            <h2 className="text-lg font-semibold">You haven&apos;t shared anything yet</h2>
                            <p className="max-w-md text-sm text-muted-foreground">
                                Use the share button on any paper, question, pack or result. Links you create show up
                                here, along with how many times they&apos;ve been opened.
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    <>
                        <div className="grid grid-cols-3 gap-3">
                            <Card>
                                <CardContent className="p-4 text-center">
                                    <p className="text-2xl font-bold tabular-nums">{shareLinks.length}</p>
                                    <p className="text-xs text-muted-foreground">Links created</p>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardContent className="p-4 text-center">
                                    <p className="text-2xl font-bold tabular-nums">{liveCount}</p>
                                    <p className="text-xs text-muted-foreground">Currently live</p>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardContent className="p-4 text-center">
                                    <p className="text-2xl font-bold tabular-nums">{totalViews}</p>
                                    <p className="text-xs text-muted-foreground">Total opens</p>
                                </CardContent>
                            </Card>
                        </div>

                        <div className="space-y-3">
                            {shareLinks.map((link) => {
                                const expiry = formatExpiry(link.expiresAt);
                                return (
                                    <Card key={link.shareId} className={cn(!link.isLive && "opacity-60")}>
                                        <CardContent className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
                                            <div className="min-w-0 flex-1 space-y-1.5">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <Badge
                                                        variant="outline"
                                                        className={cn("border-0", TYPE_BADGE_COLORS[link.resourceType])}
                                                    >
                                                        {SHARE_TYPE_LABELS[link.resourceType] || link.resourceType}
                                                    </Badge>
                                                    {!link.isLive && (
                                                        <Badge variant="outline" className="border-0 bg-muted">
                                                            {link.status === "revoked"
                                                                ? "Turned off"
                                                                : link.isExpired
                                                                    ? "Expired"
                                                                    : "Limit reached"}
                                                        </Badge>
                                                    )}
                                                </div>

                                                <p className="truncate font-medium">{link.title || "Untitled"}</p>

                                                {link.paperTitle && link.paperTitle !== link.title && (
                                                    <p className="truncate text-sm text-muted-foreground">
                                                        {link.paperTitle}
                                                    </p>
                                                )}

                                                <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                                                    <span className="flex items-center gap-1">
                                                        <Eye className="size-3.5" />
                                                        {link.viewCount} open{link.viewCount === 1 ? "" : "s"}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <BarChart3 className="size-3.5" />
                                                        {link.uniqueViewCount} unique
                                                    </span>
                                                    {expiry && <span>{expiry}</span>}
                                                    {link.maxViews && <span>Max {link.maxViews} opens</span>}
                                                </div>

                                                <p className="truncate font-mono text-xs text-muted-foreground">
                                                    {buildShareUrl(link.sharePath)}
                                                </p>
                                            </div>

                                            <div className="flex shrink-0 items-center gap-1">
                                                <Tooltip content={link.isLive ? "Copy link" : "This link no longer works"}>
                                                    <Button
                                                        size="icon"
                                                        variant="ghost"
                                                        className="rounded-full text-blue-500 hover:bg-blue-500/20 hover:text-blue-600"
                                                        onClick={() => handleCopy(link)}
                                                        disabled={!link.isLive}
                                                    >
                                                        {copiedId === link.shareId ? (
                                                            <Check className="size-4" />
                                                        ) : (
                                                            <Copy className="size-4" />
                                                        )}
                                                    </Button>
                                                </Tooltip>

                                                <Tooltip content="Open link">
                                                    <Button
                                                        asChild
                                                        size="icon"
                                                        variant="ghost"
                                                        className="rounded-full text-indigo-500 hover:bg-indigo-500/20 hover:text-indigo-600"
                                                    >
                                                        <a href={link.sharePath} target="_blank" rel="noopener noreferrer">
                                                            <Link2 className="size-4" />
                                                        </a>
                                                    </Button>
                                                </Tooltip>

                                                {link.status !== "revoked" && (
                                                    <Tooltip content="Turn this link off">
                                                        <Button
                                                            size="icon"
                                                            variant="ghost"
                                                            className="rounded-full text-red-500 hover:bg-red-500/20 hover:text-red-600"
                                                            onClick={() => revokeMutation.mutate({ shareId: link.shareId })}
                                                            disabled={revokeMutation.isPending}
                                                        >
                                                            <Trash2 className="size-4" />
                                                        </Button>
                                                    </Tooltip>
                                                )}
                                            </div>
                                        </CardContent>
                                    </Card>
                                );
                            })}
                        </div>

                        <p className="text-center text-xs text-muted-foreground">
                            Turning a link off is immediate — anyone who opens it afterwards sees a &ldquo;link turned
                            off&rdquo; message.
                        </p>
                    </>
                )}
            </div>
        </TabsContent>
    );
};

export default SharedLinksPage;
