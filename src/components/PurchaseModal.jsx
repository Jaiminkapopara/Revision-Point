"use client"

import { Coins, CreditCard, Info, ArrowRight, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { convertPriceToCoins } from "@/utils/price-to-coin-converter"

export function PurchaseModal({
    isOpen,
    onClose,
    paperGroup,
    academicPaper,
    isLoading,
    userCoins,
    onBuyWithCoins,
    onBuyWithPayment,
}) {

    const hasEnoughCoins = userCoins >= paperGroup?.coin_cost || userCoins >= academicPaper?.coin_cost || false

    return (
        <Dialog open={isOpen} onOpenChange={onClose} >
            <DialogContent
                size="6xl"
                stopOutsideClick={true}
                aria-describedby={undefined}
            >
                <div className="w-full h-full">
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <p className="text-base font-medium text-primary">{paperGroup?.paper_group_title || academicPaper?.paper_title}</p>
                            <p className="text-sm text-muted-foreground">{paperGroup?.paper_group_description || academicPaper?.paper_description}</p>
                        </div>


                        <div className="flex flex-col gap-3 rounded-lg border bg-card p-4 shadow-sm">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-muted-foreground">Price</span>
                                <span className="text-lg font-bold">${paperGroup?.price || academicPaper?.price}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-muted-foreground">Coin Cost</span>
                                <div className="flex items-center gap-1.5">
                                    <Coins className="h-4 w-4 text-amber-500" />
                                    <span className="text-lg font-bold">{paperGroup?.coin_cost || academicPaper?.coin_cost}</span>
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-muted-foreground">Your Balance</span>
                                <div className="flex items-center gap-1.5">
                                    <Coins className="h-4 w-4 text-amber-500" />
                                    <span className="text-lg font-bold">{userCoins}</span>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <div className="group relative overflow-hidden rounded-xl border bg-card p-5 shadow-sm transition-all hover:shadow-md flex flex-col gap-2 justify-between">
                                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-transparent dark:bg-gradient-to-br dark:from-amber-600/10 dark:to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                                <div className="mb-4 flex items-center gap-2">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-600 dark:bg-amber-500 dark:text-amber-100">
                                        <Coins className="h-5 w-5" />
                                    </div>
                                    <h3 className="text-lg font-semibold">Pay with Coins</h3>
                                </div>

                                <div className="mb-4 space-y-1">
                                    <div className="flex items-center justify-between text-sm">
                                        <span>Required</span>
                                        <span className="font-medium">{paperGroup?.coin_cost || academicPaper?.coin_cost} coins</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span>Your balance</span>
                                        <span className="font-medium">{userCoins} coins</span>
                                    </div>
                                    <Progress
                                        value={(userCoins / (paperGroup?.coin_cost || academicPaper?.coin_cost)) * 100}
                                        max={100}
                                        className="h-2 bg-amber-100"
                                        indicatorClassName={hasEnoughCoins ? "bg-amber-500" : "bg-red-500"}
                                    />
                                </div>

                                <Button
                                    className="w-full bg-amber-500 text-white hover:bg-amber-600 dark:bg-amber-500 dark:hover:bg-amber-600 cursor-pointer relative"
                                    disabled={!hasEnoughCoins}
                                    onClick={() => onBuyWithCoins(paperGroup || academicPaper)}
                                    isLoading={isLoading}
                                >
                                    Buy with Coins
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </div>

                            <div className="group relative overflow-hidden rounded-xl border bg-card p-5 shadow-sm transition-all hover:shadow-md flex flex-col gap-2 justify-between">
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent dark:bg-gradient-to-br dark:from-blue-700/10 dark:to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                                <div className="mb-4 flex items-center gap-2">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-700 dark:text-blue-200">
                                        <CreditCard className="h-5 w-5" />
                                    </div>
                                    <h3 className="text-lg font-semibold">Pay with Card</h3>
                                </div>

                                <div className="mb-4 space-y-1">
                                    <div className="flex items-center justify-between text-sm">
                                        <span>Amount</span>
                                        <span className="font-medium">${paperGroup?.price || academicPaper?.price}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span>Payment processor</span>
                                        {/* <Badge variant="outline" className="bg-card">
                                            Secure Payment
                                        </Badge>selectedPaperGroup  */}
                                    </div>
                                </div>

                                <Button
                                    className="w-full bg-blue-500 text-white hover:bg-blue-600 dark:bg-blue-700 dark:hover:bg-blue-800 cursor-pointer relative"
                                    onClick={() => onBuyWithPayment(paperGroup || academicPaper)}
                                    isLoading={isLoading}
                                >
                                    <span>Pay ${paperGroup?.price || academicPaper?.price}</span>
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </div>
                        </div>

                        <div className="rounded-md bg-muted/50 p-4 text-sm text-muted-foreground">
                            <div className="flex items-start gap-2">
                                <Info className="mt-0.5 h-4 w-4 text-blue-500" />
                                <div>
                                    <p>You'll get access to paper after purchase.</p>
                                    <p className="mt-1">Coins are non-refundable.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
