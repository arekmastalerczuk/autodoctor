import type { MetadataRoute } from "next"

import { indexingEnabled } from "@/lib/seo"

// TODO: on production remove the disallow-all rule once the site should be publicly discoverable.
export default function robots(): MetadataRoute.Robots {
  if (indexingEnabled) {
    return {
      rules: [
        {
          userAgent: "*",
          allow: "/",
        },
      ],
    }
  }

  return {
    rules: [
      {
        userAgent: "*",
        disallow: "/",
      },
    ],
  }
}
