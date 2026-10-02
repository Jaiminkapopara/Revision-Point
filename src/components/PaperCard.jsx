"use client";

import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Star } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import ShareButton from "@/components/share/ShareButton";
import { SHARE_RESOURCE_TYPES } from "@/utils/constants/share-constants";
import { useUser } from "@/contexts/UserProvider";

const PaperCard = ({
    variant,
    categoryId,
    groupId,
    colorIndex,
    icon,
    title,
    description,
    coverImage,
    subtitle,
    rating,
    ratingCount,
    benefits = [],
    originalPrice,
    currentPrice,
    currency = "$",
    soldCount,
    isBestSeller = false,
    className,
    allData,
    onBuyClick = () => { },
    onAddToCartClick = () => { },
    isPurchased,
    showBuyButton = true,
    showPrice = true,
    showShare = true,
    paperType = "papers"
}) => {

    const { user } = useUser();
    const effectivePurchased = isPurchased || user?.user_type === "admin";

    const colorVariants = {
        pink: {
            background: "bg-pink-50 dark:bg-pink-900/20",
            badge: "bg-pink-200 text-pink-800 dark:bg-pink-700 dark:text-pink-100",
            iconBg: "bg-pink-100 dark:bg-pink-800",
            button: "bg-pink-200 hover:bg-pink-300 text-pink-800 dark:bg-pink-700 dark:hover:bg-pink-600 dark:text-pink-100",
            link: "text-pink-800 hover:text-pink-900 dark:text-pink-300 dark:hover:text-pink-200",
            checkmark: "text-emerald-500",
            border: "border-pink-200 dark:border-pink-700 hover:border-pink-300 dark:hover:border-pink-600",
        },
        blue: {
            background: "bg-blue-50 dark:bg-blue-900/20",
            badge: "bg-blue-600 text-white dark:bg-blue-500",
            iconBg: "bg-blue-100 dark:bg-blue-800",
            button: "bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-400",
            link: "text-blue-600 hover:text-blue-700 dark:text-blue-300 dark:hover:text-blue-200",
            checkmark: "text-emerald-500",
            border: "border-blue-600 dark:border-blue-500 hover:border-blue-700 dark:hover:border-blue-400",
        },
        green: {
            background: "bg-green-50 dark:bg-green-900/20",
            badge: "bg-green-200 text-green-800 dark:bg-green-700 dark:text-green-100",
            iconBg: "bg-green-100 dark:bg-green-800",
            button: "bg-green-200 hover:bg-green-300 text-green-800 dark:bg-green-700 dark:hover:bg-green-600 dark:text-green-100",
            link: "text-green-800 hover:text-green-900 dark:text-green-300 dark:hover:text-green-200",
            checkmark: "text-emerald-500",
            border: "border-green-200 dark:border-green-700 hover:border-green-300 dark:hover:border-green-600",
        },
        purple: {
            background: "bg-purple-50 dark:bg-purple-900/20",
            badge: "bg-purple-200 text-purple-800 dark:bg-purple-700 dark:text-purple-100",
            iconBg: "bg-purple-100 dark:bg-purple-800",
            button: "bg-purple-200 hover:bg-purple-300 text-purple-800 dark:bg-purple-700 dark:hover:bg-purple-600 dark:text-purple-100",
            link: "text-purple-800 hover:text-purple-900 dark:text-purple-300 dark:hover:text-purple-200",
            checkmark: "text-emerald-500",
            border: "border-purple-200 dark:border-purple-700 hover:border-purple-300 dark:hover:border-purple-600",
        },
        orange: {
            background: "bg-orange-50 dark:bg-orange-900/20",
            badge: "bg-orange-200 text-orange-800 dark:bg-orange-700 dark:text-orange-100",
            iconBg: "bg-orange-100 dark:bg-orange-800",
            button: "bg-orange-200 hover:bg-orange-300 text-orange-800 dark:bg-orange-700 dark:hover:bg-orange-600 dark:text-orange-100",
            link: "text-orange-800 hover:text-orange-900 dark:text-orange-300 dark:hover:text-orange-200",
            checkmark: "text-emerald-500",
            border: "border-orange-200 dark:border-orange-700 hover:border-orange-300 dark:hover:border-orange-600",
        },
    };

    const randomColor = () => {
        const keys = Object.keys(colorVariants);
        const randomIndex = colorIndex % keys.length;
        return keys[randomIndex];
    };

    const colors = colorVariants[variant || randomColor() || "blue"];

    return (
        <Card
            className={cn(
                "relative overflow-hidden w-full max-w-md rounded-4xl border-none p-6 flex flex-col gap-8 pt-12",
                colors.background,
                "shadow-lg shadow-black/5 dark:shadow-black/20",
                "transition-all duration-300 hover:shadow-xl hover:shadow-black/10 dark:hover:shadow-black/30",
                className
            )}
        >
            {isBestSeller && (
                <div className="absolute right-0 top-4">
                    <Badge className={cn("rounded-l-full py-1.5 px-4 font-medium", colors.badge)}>
                        Best seller
                    </Badge>
                </div>
            )}

            {showShare && groupId && (
                <div className="absolute left-3 top-3">
                    <ShareButton
                        resourceType={SHARE_RESOURCE_TYPES.PAPER_GROUP}
                        resourceId={groupId}
                        title={title}
                        subtitle={subtitle}
                        isLocked={!effectivePurchased}
                        tooltip="Share this pack"
                    />
                </div>
            )}

            <div className="flex items-start space-x-4">
                <div className={cn("rounded-full p-2", colors.iconBg)}>
                    {icon || (
                        <div className="size-14 flex flex-col items-center justify-center relative">
                            <Image src={coverImage ? coverImage : "/assets/images/home/offers/paper.png"} alt={title} fill className="object-contain" />
                        </div>
                    )}
                </div>

                <div className="space-y-1">
                    <h3 className="text-xl font-bold text-navy-700 dark:text-white">{title}</h3>
                    {subtitle && <p className="text-gray-600 dark:text-gray-400">{subtitle}</p>}

                    {rating && (
                        <div className="flex items-center space-x-1">
                            <span className="font-semibold dark:text-white">{rating.toFixed(1)}</span>
                            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                            {ratingCount && (
                                <span className="text-gray-500 dark:text-gray-400">({ratingCount})</span>
                            )}
                        </div>
                    )}
                </div>
            </div>

            <div className="min-h-20">
                <p className="line-clamp-3 text-muted-foreground">{description}</p>
            </div>

            {/* {benefits.length > 0 && (
                <div className="space-y-2">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="flex items-start space-x-2">
                            <div className={cn("rounded-full p-0.5", colors.checkmark)}>
                                <Check className="h-4 w-4" />
                            </div>
                            <span className="text-foreground">{benefit}</span>
                        </div>
                    ))}
                </div>
            )} */}

            {showPrice && <div className="">
                {originalPrice && (
                    <div className="line-through text-red-500 dark:text-red-400 text-xl">
                        {currency} {originalPrice}
                    </div>
                )}
                <div className="text-3xl font-bold text-navy-700 dark:text-white">
                    {Number(currentPrice) ? <>{currency} {currentPrice}</> : "Free"}
                </div>
            </div>}

            <div className="flex flex-row gap-4 w-full">
                {showBuyButton && (Number(currentPrice) && !effectivePurchased) ? <Button className={cn("rounded-full py-6 flex-1", colors.button)} onClick={() => onBuyClick(allData)}>
                    Buy Now
                </Button> : ""}

                <Link href={`/${paperType}/${categoryId}/${groupId}`} className="flex-1 flex">
                    <Button
                        variant="outline"
                        className={cn("rounded-full py-6 flex-1 bg-transparent hover:bg-transparent", colors.border)}
                    >
                        Learn more
                    </Button>
                </Link>
            </div>

            {soldCount && (
                <div className="flex items-center justify-between">
                    <span className="text-foreground text-sm">{soldCount} packs sold</span>
                    <Link href="#" className={cn("text-sm font-medium", colors.link)}>
                        Free samples
                    </Link>
                </div>
            )}
        </Card>
    );
};

export default PaperCard;
