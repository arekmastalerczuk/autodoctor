import type { LucideIcon } from "lucide-react"

type IconCardProps = {
  icon: LucideIcon
  title: string
  text: string
}

export function IconCard({ icon: Icon, title, text }: IconCardProps) {
  return (
    <div className="rounded-md border border-border bg-card p-6 text-card-foreground transition-colors duration-300 hover:border-lime-600/40 hover:bg-primary/25 dark:hover:bg-lime-950/50">
      <Icon className="mb-5 size-6 text-lime-700 dark:text-lime-200" />
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p>
    </div>
  )
}
