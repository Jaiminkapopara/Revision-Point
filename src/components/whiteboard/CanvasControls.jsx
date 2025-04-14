"use client"

import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Undo2, Redo2, Trash2, ZoomIn, ZoomOut, Maximize } from "lucide-react"

const CanvasControls = ({
    onUndo,
    onRedo,
    onClear,
    onZoomIn,
    onZoomOut,
    onResetZoom,
    canUndo,
    canRedo,
    zoomLevel,
}) => {
    return (
        <TooltipProvider>
            <div className="flex items-center space-x-1">
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" onClick={onUndo} disabled={!canUndo} className="h-9 w-9">
                            <Undo2 size={20} />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">Undo (Ctrl+Z)</TooltipContent>
                </Tooltip>

                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" onClick={onRedo} disabled={!canRedo} className="h-9 w-9">
                            <Redo2 size={20} />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">Redo (Ctrl+Shift+Z)</TooltipContent>
                </Tooltip>

                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" onClick={onClear} className="h-9 w-9">
                            <Trash2 size={20} />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">Clear Canvas</TooltipContent>
                </Tooltip>

                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600 mx-1" />

                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" onClick={onZoomIn} className="h-9 w-9">
                            <ZoomIn size={20} />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">Zoom In (+)</TooltipContent>
                </Tooltip>

                <div className="flex items-center justify-center min-w-[50px] text-sm font-medium">{zoomLevel}%</div>

                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" onClick={onZoomOut} className="h-9 w-9">
                            <ZoomOut size={20} />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">Zoom Out (-)</TooltipContent>
                </Tooltip>

                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" onClick={onResetZoom} className="h-9 w-9">
                            <Maximize size={20} />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">Reset View (0)</TooltipContent>
                </Tooltip>
            </div>
        </TooltipProvider>
    )
}

export default CanvasControls
