"use client"

import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Save, Upload } from "lucide-react"
import { useRef } from "react"

const FileControls = ({ onSave, onImport }) => {

    const fileInputRef = useRef(null)

    const handleImportClick = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click()
        }
    }

    return (
        <TooltipProvider>
            <div className="flex items-center space-x-1">
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" onClick={onSave} className="h-9 w-9">
                            <Save size={20} />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">Save as Image (Ctrl+S)</TooltipContent>
                </Tooltip>

                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" onClick={handleImportClick} className="h-9 w-9">
                            <Upload size={20} />
                            <input type="file" ref={fileInputRef} onChange={onImport} accept="image/*" className="hidden" />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">Import Image</TooltipContent>
                </Tooltip>
            </div>
        </TooltipProvider>
    )
}

export default FileControls
