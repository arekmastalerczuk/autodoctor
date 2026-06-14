import Image from "next/image"

export function AboutEngineSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
      <div className="overflow-hidden rounded-2xl border border-border bg-secondary shadow-sm">
        <Image
          src="/about-engine.png"
          alt="Szczegół techniczny silnika w kontekście diagnostyki i serwisu"
          width={1536}
          height={1024}
          className="block h-auto w-full"
          sizes="(max-width: 1024px) 100vw, 1280px"
        />
      </div>
    </section>
  )
}
