"use client"

import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"

const ColorPicker = ({ selectedColor, onColorChange, onOpacityChange, opacity }) => {

    const colors = [
        "#000000", // Black
        "#ffffff", // White
        "#ef4444", // Red
        "#f97316", // Orange
        "#eab308", // Yellow
        "#22c55e", // Green
        "#3b82f6", // Blue
        "#8b5cf6", // Purple
        "#ec4899", // Pink
    ]

    return (
        <div className="absolute top-14 left-0 z-10 p-3 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 w-64">
            <div className="grid grid-cols-3 gap-2 mb-3">
                {colors.map((color) => (
                    <button
                        key={color}
                        className={cn(
                            "w-full h-8 rounded-md border",
                            color === "#ffffff" ? "border-gray-300 dark:border-gray-600" : "border-transparent",
                            selectedColor === color ? "ring-2 ring-offset-2 ring-blue-500 dark:ring-offset-gray-800" : "",
                        )}
                        style={{ backgroundColor: color }}
                        onClick={() => onColorChange(color)}
                    />
                ))}
            </div>

            <div className="space-y-4">
                <div>
                    <label className="text-sm font-medium mb-1 block">Custom Color</label>
                    <input
                        type="color"
                        value={selectedColor}
                        onChange={(e) => onColorChange(e.target.value)}
                        className="w-full h-8 rounded-md cursor-pointer"
                    />
                </div>

                <div>
                    <div className="flex justify-between mb-1">
                        <label className="text-sm font-medium">Opacity</label>
                        <span className="text-sm">{Math.round(opacity * 100)}%</span>
                    </div>
                    <Slider
                        value={[opacity * 100]}
                        min={10}
                        max={100}
                        step={5}
                        onValueChange={(value) => onOpacityChange(value[0] / 100)}
                        className="w-full"
                    />
                </div>
            </div>
        </div>
    )
}

export default ColorPicker
