"use client"

import { Slider } from "@/components/ui/slider"

const LineWidthControl = ({ width, onWidthChange }) => {

    const presets = [1, 3, 5, 8, 12]

    return (
        <div className="absolute top-14 left-0 z-10 p-3 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 w-64">
            <div className="space-y-4">
                <div>
                    <div className="flex justify-between mb-1">
                        <label className="text-sm font-medium">Line Width</label>
                        <span className="text-sm">{width}px</span>
                    </div>
                    <Slider
                        value={[width]}
                        min={1}
                        max={20}
                        step={1}
                        onValueChange={(value) => onWidthChange(value[0])}
                        className="w-full"
                    />
                </div>

                <div>
                    <label className="text-sm font-medium mb-2 block">Presets</label>
                    <div className="flex justify-between">
                        {presets.map((preset) => (
                            <button
                                key={preset}
                                className="flex flex-col items-center justify-center"
                                onClick={() => onWidthChange(preset)}
                            >
                                <div
                                    className="rounded-full bg-gray-800 dark:bg-gray-200 mb-1"
                                    style={{
                                        width: `${preset * 2}px`,
                                        height: `${preset * 2}px`,
                                        opacity: width === preset ? 1 : 0.6,
                                    }}
                                />
                                <span className="text-xs">{preset}px</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LineWidthControl
