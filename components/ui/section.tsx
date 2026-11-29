import * as React from "react"

import { cn } from "@/lib/utils"

export function Section({
  className,
  ...props
}: React.ComponentProps<"section">) {
  return <section className={cn("section-spacing", className)} {...props} />
}

type SectionHeaderProps = {
  id: string
  title: string
  accent: string
  description?: string
  className?: string
}

export function SectionHeader({
  id,
  title,
  accent,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("mb-10 md:mb-14", className)}>
      <h2 id={id} className="type-title scroll-mt-8">
        {title} <span className="text-brand italic">{accent}</span>
      </h2>
      {description ? <p className="type-lead mt-4">{description}</p> : null}
    </div>
  )
}