"use client"

import Image from "next/image"
import { m, useReducedMotion } from "framer-motion"

import me from "@/public/me.webp"
import { cn } from "@/lib/utils"

const technologies = [
  { label: "Next.js", position: "left-0 top-[16%] sm:-left-10 sm:top-[12%]", duration: 3.5, delay: 0, mobile: true },
  { label: "React", position: "right-0 top-[20%] sm:-right-10 sm:top-[16%]", duration: 4, delay: 0.5, mobile: true },
  { label: "AI / ML", position: "left-[18%] top-0 sm:left-8 sm:-top-4", duration: 3, delay: 0.3, mobile: true },
  { label: "MySQL", position: "sm:-left-4 sm:top-[30%]", duration: 3, delay: 1.8, mobile: false },
  { label: "Docker", position: "sm:-right-6 sm:top-[38%]", duration: 3, delay: 1, mobile: false },
  { label: "Prisma", position: "left-[4%] top-[48%] sm:-left-12 sm:top-[48%]", duration: 3, delay: 1.5, mobile: true },
  { label: "Python", position: "right-0 top-[62%] sm:-right-12 sm:top-[60%]", duration: 4.2, delay: 0.8, mobile: true },
  { label: "TypeScript", position: "sm:-left-8 sm:top-[68%]", duration: 3.8, delay: 1, mobile: false },
  { label: "React Native", position: "left-[14%] bottom-0 sm:left-10 sm:-bottom-4", duration: 3, delay: 1.2, mobile: true },
  { label: "Node.js", position: "right-[10%] bottom-1 sm:right-8 sm:-bottom-5", duration: 3, delay: 0.6, mobile: true },
]

export default function ProfileImage() {
  const reduceMotion = useReducedMotion()

  return (
    <m.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="flex justify-center"
    >
      {/* py-8 on mobile gives the top and bottom chips room; removed from sm up */}
      <div className="relative mx-auto w-full max-w-sm py-8 sm:w-72 sm:py-0 lg:w-88">
        {/* Photo (floats gently) */}
        <m.div
          animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="relative mx-auto aspect-4/5 w-60 sm:w-full"
        >
          {/* Flat tinted panel offset behind the photo */}
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border border-border bg-brand-subtle"
          />
          <div className="absolute inset-0 overflow-hidden rounded-3xl border border-border bg-muted">
            <Image
              src={me}
              alt="Gilbert Munuo"
              fill
              sizes="(min-width: 1024px) 352px, (min-width: 640px) 288px, 240px"
              className="object-cover"
              priority
            />
          </div>
        </m.div>

        {/* Technologies: positioned around the photo at every size */}
        <ul
          aria-label="Technologies"
          className="pointer-events-none absolute inset-0"
        >
          {technologies.map((tech, index) => (
            // Outer layer: entrance fade + positioning
            <m.li
              key={tech.label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.06 }}
              className={cn(
                "pointer-events-auto absolute",
                tech.mobile ? "block" : "hidden sm:block",
                tech.position
              )}
            >
              {/* Inner layer: float, tilt, and hover scale */}
              <m.span
                animate={
                  reduceMotion ? undefined : { y: [0, -10, 0], rotate: [0, 2, 0] }
                }
                transition={{
                  repeat: Infinity,
                  duration: tech.duration,
                  delay: tech.delay,
                  ease: "easeInOut",
                }}
                whileHover={reduceMotion ? undefined : { scale: 1.1 }}
                className="block whitespace-nowrap rounded-full border border-border bg-card px-3 py-1.5 font-mono text-xs text-foreground"
              >
                {tech.label}
              </m.span>
            </m.li>
          ))}
        </ul>
      </div>
    </m.div>
  )
}