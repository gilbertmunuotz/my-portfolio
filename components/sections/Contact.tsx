import { Mail } from "lucide-react"

import { Reveal } from "@/components/ui/motion/reveal"
import { Button } from "@/components/ui/button"
import { Section } from "@/components/ui/section"

export default function ContactSection() {
  return (
    <Section id="contact" aria-labelledby="contact-heading">
      <Reveal>
        <div className="surface-card bg-brand-subtle px-6 py-12 text-center sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <div className="mx-auto flex max-w-2xl flex-col items-center">
            <h2 id="contact-heading" className="type-title">
              Let&apos;s Build{" "}
              <span className="text-brand italic">Something Great</span>
            </h2>

            <p className="type-lead mx-auto mt-6">
              Open to collaborations, freelance opportunities, and
              product-focused engineering roles.
            </p>

            <Button asChild size="xl" variant="brand" className="mt-8 sm:mt-10">
              <a href="mailto:officialgilbert45@gmail.com">
                <Mail aria-hidden />
                Contact Me
              </a>
            </Button>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}