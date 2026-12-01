"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/utils/cn";

/**
 * A photo in a frame that shimmers until the image arrives, then fades it in — so slow
 * connections see a calm placeholder instead of a blank box. The frame sets the shape:
 *   <Photo photo={photos.campusFront} className="aspect-4/3 rounded-media" sizes="50vw" />
 * Extra props (data-img-effect, style…) go on the frame.
 */
export default function Photo({ photo, sizes = "100vw", priority = false, className, imageClassName, ...props }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={cn("relative overflow-hidden", !loaded && "skeleton", className)} {...props}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        onLoad={() => setLoaded(true)}
        className={cn(
          "cover transition-opacity duration-700 ease-out-expo",
          loaded ? "opacity-100" : "opacity-0",
          imageClassName,
        )}
      />
    </div>
  );
}
