"use client";

import Image from "next/image";
import Link from "next/link";
import { BookOpen, Layers } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { PAPER_TYPE_ROUTE_SEGMENTS } from "@/utils/constants/share-constants";

import ShareHeader from "./ShareHeader";
import ShareCta from "./ShareCta";

const AGE_GROUP_LABELS = {
    "pre_11_+": "Pre 11+",
    "11_+": "11+",
    "13_+": "13+",
    "1_to_6": "Years 1-6",
};

/** Public preview of a collection — a browsable index of its paper packs. */
export default function SharedCategoryView({ payload }) {
    const { paperCategory = {}, paperGroups = [], share, appPath, viewer } = payload;

    const routeSegment = PAPER_TYPE_ROUTE_SEGMENTS[paperCategory.paperType] || "papers";

    return (
        <main className="w-full">
            <ShareHeader share={share} resourceType={payload.resourceType} />

            <section className="bg-blue-tertiary/40 dark:bg-muted/20">
                <div className="mx-auto w-full max-w-5xl space-y-3 px-4 py-8 text-center">
                    <div className="flex flex-wrap justify-center gap-2">
                        {paperCategory.ageGroup && (
                            <Chip variant="light" color="blue" radius="pill" size="sm" border="none">
                                {AGE_GROUP_LABELS[paperCategory.ageGroup] || paperCategory.ageGroup}
                            </Chip>
                        )}
                        {paperCategory.paperType && (
                            <Chip variant="light" color="indigo" radius="pill" size="sm" border="none">
                                <span className="capitalize">{paperCategory.paperType.replace("_", " ")}</span>
                            </Chip>
                        )}
                    </div>

                    <h1 className="text-3xl font-bold text-blue-secondary sm:text-4xl dark:text-white">
                        {paperCategory.title}
                    </h1>

                    {paperCategory.description && (
                        <p className="mx-auto max-w-2xl text-muted-foreground">{paperCategory.description}</p>
                    )}

                    <p className="flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
                        <Layers className="size-4" />
                        {paperCategory.groupCount} paper pack{paperCategory.groupCount === 1 ? "" : "s"}
                    </p>
                </div>
            </section>

            <section className="mx-auto w-full max-w-5xl space-y-6 px-4 py-8">
                <h2 className="text-xl font-semibold">Paper packs in this collection</h2>

                {paperGroups.length > 0 ? (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {paperGroups.map((group) => (
                            <Link
                                key={group.paperGroupId}
                                href={`/${routeSegment}/${paperCategory.paperCategoryId}/${group.paperGroupId}`}
                                className="group"
                            >
                                <Card className="h-full overflow-hidden transition-shadow group-hover:shadow-md">
                                    <div className="relative h-36 w-full bg-muted/40">
                                        <Image
                                            src={group.imageUrl || "/assets/images/papers/paper-group.png"}
                                            alt={group.title || "Paper pack"}
                                            fill
                                            unoptimized
                                            className="object-contain p-3"
                                        />
                                    </div>
                                    <CardContent className="space-y-2 p-4">
                                        <h3 className="font-medium group-hover:text-blue-primary">{group.title}</h3>
                                        {group.description && (
                                            <p className="line-clamp-2 text-sm text-muted-foreground">{group.description}</p>
                                        )}
                                        <div className="flex items-center justify-between pt-1 text-sm">
                                            <span className="flex items-center gap-1.5 text-muted-foreground">
                                                <BookOpen className="size-3.5" />
                                                {group.paperCount} paper{group.paperCount === 1 ? "" : "s"}
                                            </span>
                                            <span className="font-semibold">
                                                {Number(group.price) > 0 ? `£${group.price}` : "Free"}
                                            </span>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
                        This collection doesn&apos;t have any published packs yet.
                    </p>
                )}

                {paperCategory.hiddenGroupCount > 0 && (
                    <p className="text-center text-sm text-muted-foreground">
                        + {paperCategory.hiddenGroupCount} more pack{paperCategory.hiddenGroupCount === 1 ? "" : "s"}
                    </p>
                )}

                <ShareCta
                    isAuthenticated={viewer?.isAuthenticated}
                    hasAccess
                    isFree
                    appPath={appPath}
                    lockedCount={0}
                    openLabel="Browse this collection"
                />
            </section>
        </main>
    );
}
