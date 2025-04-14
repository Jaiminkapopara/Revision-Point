import React, { Children } from 'react'
import { Button } from "@/components/ui/button";
import { DownloadIcon } from "lucide-react";

const DownloadButton = ({ children, fileUrl, fileName, ...props }) => {

    const handleDownload = () => {
        const link = document.createElement('a');
        link.href = fileUrl;
        link.download = fileName;
        link.target = '_blank'; // optional: opens in new tab
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      };
    
      return (
        <Button onClick={handleDownload} variant="default" className="gap-2" {...props}>
          {children}
        </Button>
      );
}

export default DownloadButton
