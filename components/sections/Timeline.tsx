import { Reveal } from "@/components/ui/motion/reveal"
import { StaggerList } from "@/components/ui/motion/stagger-list"
import { Badge } from "@/components/ui/badge"
import { Section, SectionHeader } from "@/components/ui/section"
import { experiences } from "@/lib/data/experiences"
import { techStack } from "@/lib/data/tech-stack"

export default function ExperienceTimeline() {
  return (
    <Section id="journey" aria-labelledby="journey-heading">
      <SectionHeader
        id="journey-heading"
        title="Professional"
        accent="Journey"
      />

      <div className="relative grid gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <h3 className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
            Core Technologies
          </h3>

          <StaggerList className="flex flex-wrap gap-2.5">
            {techStack.map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="rounded-full border-border bg-card px-2.5 py-1 font-mono text-xs font-normal text-foreground"
              >
                {tech}
              </Badge>
            ))}
          </StaggerList>
        </div>

        <div className="relative">
          <div
            className="absolute left-3 top-0 h-full w-px bg-border"
            aria-hidden
          />

          <div className="space-y-10 md:space-y-12">
            {experiences.map((exp, index) => (
              <Reveal
                key={exp.id}
                delay={index * 0.08}
                className="relative pl-10"
              >
                <span
                  className="absolute left-0 top-1.5 size-6 rounded-full border-2 border-brand bg-background"
                  aria-hidden
                />

                <p className="meta uppercase tracking-wider text-brand">
                  {exp.year}
                </p>

                <h3 className="type-card-title mt-1">{exp.role}</h3>

                {exp.url ? (
                  <a
                    href={exp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-sm text-[0.9375rem] text-brand decoration-brand/40 underline-offset-4 transition-colors hover:decoration-brand"
                  >
                    {exp.company}
                  </a>
                ) : (
                  <p className="type-body">{exp.company}</p>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}