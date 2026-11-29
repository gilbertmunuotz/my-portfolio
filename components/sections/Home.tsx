"use client"

import { m, type Variants } from "framer-motion"
import { ArrowDown } from "lucide-react"
import { TypeAnimation } from "react-type-animation"

import { Button } from "@/components/ui/button"

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const item: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
}

const roles = [
  "Software Engineer..",
  "Full Stack Developer..",
  "AI Engineer...",
  "ML Enthusiast...",
]

const typingSequence = roles.flatMap((role) => [role, 2000])

export default function Home() {
  return (
    <m.div
      className="flex flex-col justify-center"
      variants={container}
      initial="hidden"
      animate="show"
    >
      <m.p variants={item} className="eyebrow inline-flex items-center gap-2">
        <span aria-hidden="true" className="text-base leading-none">
          👋
        </span>
        Hi, I&apos;m
      </m.p>

      <m.h1 id="hero-heading" variants={item} className="type-display mt-5">
        Gilbert
      </m.h1>

      <m.p
        variants={item}
        className="mt-5 min-h-8 text-xl text-foreground sm:text-2xl"
      >
        <span className="sr-only">
          Software Engineer, Full Stack Developer, AI Engineer and ML
          Enthusiast
        </span>

        {/* Animated roles: hidden from assistive tech and for reduced-motion users */}
        <span aria-hidden="true" className="motion-reduce:hidden">
          <TypeAnimation
            sequence={typingSequence}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            cursor={true}
          />
        </span>
        <span aria-hidden="true" className="hidden motion-reduce:inline">
          Software Engineer
        </span>
      </m.p>

      <m.p variants={item} className="type-lead mt-6">
        I build scalable web, mobile, and AI-powered applications focused on
        performance, usability, and solving real-world problems.
      </m.p>

      <m.div variants={item} className="mt-8 sm:mt-10">
        <Button asChild variant="brand" size="xl" className="group">
          <a href="#projects">
            Explore My Work
            <ArrowDown className="transition-transform group-hover:translate-y-0.5" />
          </a>
        </Button>
      </m.div>
    </m.div>
  )
}