import type { Metadata } from "next"

export const indexingEnabled = process.env.ALLOW_INDEXING === "true"

// TODO: on production set ALLOW_INDEXING=true when the site should be indexable.
export const robotsMetadata: NonNullable<Metadata["robots"]> = indexingEnabled
  ? {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    }
  : {
      index: false,
      follow: false,
      noarchive: true,
      googleBot: {
        index: false,
        follow: false,
        noimageindex: true,
        "max-video-preview": -1,
        "max-image-preview": "none",
        "max-snippet": -1,
      },
    }
