"use client"

import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Square, Circle, LineChartIcon as LineIcon, Triangle, Diamond, ArrowRight } from "lucide-react"

const ShapeTools = ({ activeTool, onToolChange }) => {

    const shapes = [
        { id: "line", icon: <LineIcon size={20} />, tooltip: "Line" },
        { id: "rectangle", icon: <Square size={20} />, tooltip: "Rectangle" },
        { id: "circle", icon: <Circle size={20} />, tooltip: "Circle" },
        { id: "triangle", icon: <Triangle size={20} />, tooltip: "Triangle" },
        { id: "diamond", icon: <Diamond size={20} />, tooltip: "Diamond" },
        { id: "arrow", icon: <ArrowRight size={20} />, tooltip: "Arrow" },
      ]
    
      return (
        <div className="p-3 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <TooltipProvider>
            <div className="grid grid-cols-3 gap-1">
              {shapes.map((shape) => (
                <Tooltip key={shape.id}>
                  <TooltipTrigger asChild>
                    <Button
                      variant={activeTool === shape.id ? "default" : "ghost"}
                      size="icon"
                      onClick={() => onToolChange(shape.id)}
                      className="h-9 w-9"
                    >
                      {shape.icon}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">{shape.tooltip}</TooltipContent>
                </Tooltip>
              ))}
            </div>
          </TooltipProvider>
        </div>
      )
}

export default ShapeTools
