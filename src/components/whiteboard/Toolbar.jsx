"use client"

import { Eraser, Minus, Move, Paintbrush, Palette, Pen, Pencil, Square, Zap } from 'lucide-react'
import React from 'react'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip'
import { Button } from '../ui/button'

const Toolbar = ({
    activeTool,
    onToolChange,
    onColorPickerToggle,
    onLineWidthToggle,
    onShapeToolsToggle,
    drawingColor,
  }) => {

    const tools = [
      { id: "pencil", icon: <Pencil size={20} />, tooltip: "Pencil (P) - Pixelated lines" },
      { id: "pen", icon: <Pen size={20} />, tooltip: "Pen (N) - Smooth curves" },
      { id: "brush", icon: <Paintbrush size={20} />, tooltip: "Brush (B) - Pressure sensitive" },
      { id: "eraser", icon: <Eraser size={20} />, tooltip: "Eraser (E)" },
      { id: "laser", icon: <Zap size={20} />, tooltip: "Laser Pointer (L)" },
      { id: "pan", icon: <Move size={20} />, tooltip: "Pan (Space)" },
    ]
  
    return (
      <TooltipProvider>
        <div className="flex items-center space-x-1">
          {tools.map((tool) => (
            <Tooltip key={tool.id}>
              <TooltipTrigger asChild>
                <Button
                  variant={activeTool === tool.id ? "default" : "ghost"}
                  size="icon"
                  onClick={() => onToolChange(tool.id)}
                  className="h-9 w-9"
                >
                  {tool.icon}
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">{tool.tooltip}</TooltipContent>
            </Tooltip>
          ))}
  
          <div className="h-6 w-px bg-gray-300 dark:bg-gray-600 mx-1" />
  
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={onColorPickerToggle} className="h-9 w-9 relative">
                <Palette size={20} />
                <div
                  className="absolute bottom-1 right-1 w-3 h-3 rounded-full border border-gray-300 dark:border-gray-600"
                  style={{ backgroundColor: drawingColor }}
                />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom">Color (C)</TooltipContent>
          </Tooltip>
  
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={onLineWidthToggle} className="h-9 w-9">
                <Minus size={20} />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom">Line Width (W)</TooltipContent>
          </Tooltip>
  
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={onShapeToolsToggle} className="h-9 w-9">
                <Square size={20} />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom">Shapes (S)</TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>
    )
}

export default Toolbar
