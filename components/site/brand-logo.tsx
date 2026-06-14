import Image from "next/image"

import { siteData } from "@/lib/site-data"
import { cn } from "@/lib/utils"

type BrandLogoProps = {
  className?: string
  priority?: boolean
  sizes?: string
}

export function BrandLogo({
  className,
  priority = false,
  sizes = "180px",
}: BrandLogoProps) {
  return (
    <span className="block">
      <Image
        src="/autodoctor-logo.png"
        alt={siteData.name}
        width={1400}
        height={500}
        priority={priority}
        sizes={sizes}
        className={cn("h-auto w-full", className)}
      />
    </span>
  )
}
