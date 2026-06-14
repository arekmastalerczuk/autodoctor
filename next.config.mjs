/** @type {import('next').NextConfig} */
// TODO: on production set ALLOW_INDEXING=true when the site should be indexable.
const allowIndexing = process.env.ALLOW_INDEXING === "true"

const nextConfig = {
  async headers() {
    if (allowIndexing) {
      return []
    }

    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow, noarchive",
          },
        ],
      },
    ]
  },
}

export default nextConfig
