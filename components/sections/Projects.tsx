import { ExternalLink } from "lucide-react"

import { projects } from "@/lib/data/projects"
import { Reveal } from "@/components/ui/motion/reveal"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Section, SectionHeader } from "@/components/ui/section"

export default function ProjectsSection() {
  return (
    <Section id="projects" aria-labelledby="projects-heading">
      <SectionHeader
        id="projects-heading"
        title="Latest"
        accent="Projects"
      />

      <div className="grid auto-rows-fr gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={index * 0.1}>
            <Card
              className="
                flex
                h-full
                flex-col
                transition-[transform,border-color]
                duration-300
                ease-out
                hover:-translate-y-1
                hover:border-brand/40
                motion-reduce:transition-none
                motion-reduce:hover:translate-y-0
              "
            >
              <CardHeader>
                <CardTitle className="type-card-title">
                  {project.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col space-y-4">
                <p className="type-body line-clamp-4">
                  {project.description}
                </p>

                <div className="flex min-h-16 flex-wrap content-start gap-2">
                  {project.tech.map((t, i) => (
                    <Badge
                      key={`${project.title}-${t}-${i}`}
                      variant="outline"
                      className="rounded-full border-border bg-card px-2.5 py-1 font-mono text-xs font-normal text-foreground"
                    >
                      {t}
                    </Badge>
                  ))}
                </div>

                <Button
                  asChild
                  variant="outline"
                  className="mt-auto w-fit hover:border-brand hover:text-brand"
                >
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Project
                    <span className="sr-only">: {project.title} (opens in a new tab)</span>
                    <ExternalLink aria-hidden />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}