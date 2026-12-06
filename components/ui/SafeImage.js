"use client";
import Image from "next/image";
import { useState } from "react";
import { Flower2 } from "lucide-react";

// Shows a branded placeholder when there is no photo yet, or if an image fails to load.
export default function SafeImage({ src, alt, className = "", fill, showCaption = false, ...props }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return (
      <div role="img" aria-label={alt} className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-blush to-rose/30 text-rose ${fill ? "absolute inset-0" : "h-full w-full"} ${className}`}>
        <Flower2 className="h-10 w-10" strokeWidth={1.5} />
        {showCaption && !src && <span className="text-xs font-medium text-wine/70">Photo coming soon</span>}
      </div>
    );
  }
  return <Image src={src} alt={alt} fill={fill} className={className} onError={() => setFailed(true)} {...props} />;
}
