import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ClockIcon, StarIcon, FileTextIcon, CalendarDays, Medal, Timer, Star, Download } from "lucide-react";
import { Chip } from "./ui/chip";
import DownloadButton from "./common/DownloadButton";
import { cn } from "@/lib/utils";

export default function PaperDetailsCard({ data, className }) {
    return (
        <Card className={cn("w-full max-w-3xl rounded-2xl shadow-md border p-4 bg-muted/30", className)}>
            <CardHeader>
                <div className="flex flex-col gap-2">
                    <h2 className="text-xl font-bold leading-tight text-blue-primary">{data?.paper_title}</h2>
                    <p className="text-sm text-muted-foreground">{data?.board_name} {data?.subject_name}</p>
                </div>
            </CardHeader>

            <Separator className="" />

            <CardContent className="flex flex-col gap-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                    <Chip className='gap-1 p-1' variant='light' color='purple' radius='pill' border='none'><Timer size={16} /></Chip>
                    <span>Duration: <strong>{data?.duration ? (Number(data.duration) / 60).toFixed(2) : "N/A"} Min</strong></span>
                </div>

                <div className="flex items-center gap-2">
                    <Chip className='gap-1 p-1' variant='light' color='orange' radius='pill' border='none'><Star size={16} /></Chip>
                    <span>Marks: <strong>{data?.total_marks}</strong></span>
                </div>

                {data?.paper_year && <div className="flex items-center gap-2">
                    <Chip className='gap-1 p-1' variant='light' color='blue' radius='pill' border='none'><CalendarDays size={16} /></Chip>
                    <span>Year: <strong>{data?.paper_year}</strong></span>
                </div>}

                <div className="flex items-center gap-2">
                    <Chip className='gap-1 p-1' variant='light' color='yellow' radius='pill' border='none'><Medal size={16} /></Chip>
                    <span>Difficulty: <strong className="capitalize">{data?.difficulty_level}</strong></span>
                </div>

                <div className="flex items-center gap-2">
                    {/* <Badge variant="secondary" className="capitalize">
                        {data?.paper_type}
                    </Badge> */}
                    {data?.is_premium === 1 && (
                        <Badge variant="default" className="bg-yellow-400">
                            Premium
                        </Badge>
                    )}
                </div>

                <p className="text-xs text-muted-foreground">
                    {data?.paper_description}
                </p>
            </CardContent>

            <Separator className="" />

            <CardFooter className="flex justify-end">
                {data?.paper_image_path && <DownloadButton size="sm" variant="outline" fileUrl={data?.paper_image_path}>
                    <Download size={16} /> Download Paper
                </DownloadButton>}
            </CardFooter>
        </Card>
    );
}
