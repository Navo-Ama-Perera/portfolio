
"use client"
import type { EmblaCarouselType } from "embla-carousel"
import Image from "next/image"
import { useCallback, useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Rocket } from "lucide-react"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const projects = [
  {
    title: "Sign-Bridge",
    description:
      "A group project using Arduino microcontrollers, flex sensors, and GSM modules to create a smart glove for mute people. The glove converts sign language gestures into audible voice messages, enabling seamless communication.",
    tech: ["Arduino", "Flex Sensors", "GSM Modules"],
    image: "/sign.png",
    link: "https://drive.google.com/file/d/19E4dzU6I4VLTdJhyJWsAXYRmgEEQi6Lb/view?usp=drive_link",
    github: "",
  },
  {
    title: "E-Watch – E-commerce Website",
    description:
      "A group project that delivers a full-fledged online watch store with product browsing, cart functionality, user authentication, and order management. It offers a practical e-commerce experience from both user and admin perspectives.",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    image: "/ecom.png",
    link: "https://drive.google.com/file/d/19E4dzU6I4VLTdJhyJWsAXYRmgEEQi6Lb/view?usp=drive_link",
    github: "https://github.com/NavoAma-Perera/E-Com-Web",
  },
  {
    title: "IoT Dashboard",
    description:
      "A group-developed IoT Dashboard web and mobile app. It enables remote device management, configuration, real-time visualization, alerting, and report generation.",
    tech: ["Next.js", "NestJS", "MongoDB", "Shadcn UI", "Tailwind CSS", "AWS"],
    image: "/iot.png",
    link: "",
    github: "https://github.com/MohamedASHRIF/CeyAgro-IOT",
  },
  {
    title: "Portfolio Website",
    description:
      "An individual project built with Next.js, Shadcn UI, and Tailwind CSS. This portfolio showcases my skills, experience, and projects with a clean, responsive, and modern UI designed to highlight my work effectively.",
    tech: ["Next.js", "Shadcn UI", "Tailwind CSS"],
    image: "/portfolio.png",
    link: "",
    github: "https://github.com/NavoAma-Perera/portfolio",
  },
  {
    title: "Accessible Sri Lanka",
    description:
      "A group project built to help people with disabilities and caregivers find accessible, convenient locations across Sri Lanka. Users can explore places, review accessibility features, and contribute new entries, promoting an inclusive and navigable environment.",
    tech: ["React", "Vue", "Mantine UI", "Ballerina"],
    image: "/access.png",
    link: "https://www.youtube.com/watch?feature=shared&v=4Xwdvp-wJzA",
    github: "https://github.com/HKSahanTharaka/iwb25-354-jrsharks",
  },
  {
    title: "UI/UX Work",
    description:
      "Explore my full range of UI and UX design projects on Behance, showcasing wireframes, prototypes, and visual design work created with Canva, Figma, and other tools.",
    tech: ["Figma", "Canva", "Wireframes", "Prototypes"],
    image: "/ui.png",
    link: "https://www.behance.net/navoperera",
    github: "",
  },
]

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [carouselApi, setCarouselApi] = useState<EmblaCarouselType | null>(null)

const handleCarouselApi = useCallback((api: EmblaCarouselType | undefined) => {
  setCarouselApi(api ?? null)
}, [])

  useEffect(() => {
    if (!carouselApi) return

    const updateActiveIndex = () => {
      setActiveIndex(carouselApi.selectedScrollSnap())
    }

    updateActiveIndex()
    carouselApi.on("select", updateActiveIndex)

    return () => {
      carouselApi.off("select", updateActiveIndex)
    }
  }, [carouselApi])

  return (
    <section className="py-10 w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-8 overflow-x-clip">

      {/* Heading */}

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 text-cyan-300 text-xs tracking-wider uppercase mb-5">
          <Rocket size={14} />
          My Creative Work
        </div>

        <h2 className="text-3xl md:text-5xl font-bold text-white">
          What I Have <span className="text-cyan-400">Built</span>
        </h2>

        <p className="mt-4 text-gray-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          A collection of projects, ideas, and solutions I have brought to life.
        </p>

        <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 via-white to-yellow-400 rounded-full mx-auto mt-6" />
      </motion.div>

      {/* Projects Carousel */}

      <Carousel
        setApi={handleCarouselApi}
        opts={{
          align: "center",
          loop: true,
          slidesToScroll: 1,
        }}
        className="w-full min-w-0 max-w-5xl mx-auto relative"
      >
        <CarouselContent className="py-8">
          {projects.map((project, index) => {
            const isActive = activeIndex === index

            return (
              <CarouselItem
                key={project.title}
                className="pl-5 pr-1 basis-full md:basis-1/2 lg:basis-1/3"
              >
                <motion.div
                  animate={{
                    scale: isActive ? 1.01 : 0.91,
                    y: isActive ? -8 : 0,
                    opacity: isActive ? 1 : 0.72,
                  }}
                  transition={{
                    duration: 0.45,
                    ease: "easeInOut",
                  }}
                  className={`h-full backdrop-blur-xl rounded-xl p-5 shadow-2xl relative transition-all duration-300 ${
                    isActive
                      ? "bg-white/10 border-2 border-cyan-400 shadow-cyan-400/20"
                      : "bg-white/5 border border-white/20 hover:border-cyan-400/50"
                  }`}
                >
                  {/* Active card glow */}

                  {isActive && (
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan-400/10 via-transparent to-yellow-400/5 pointer-events-none" />
                  )}

                  <div className="relative z-10">

                    {/* Project image */}

                    <div className="relative w-full h-48 rounded-lg overflow-hidden mb-4">
                      <Image
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Project title */}

                    <h3
                      className={`text-xl font-semibold mb-2 transition-colors ${
                        isActive ? "text-cyan-400" : "text-white"
                      }`}
                    >
                      {project.title}
                    </h3>

                    {/* Project description */}

                    <p className="text-gray-300 text-sm mb-4 min-h-[120px]">
                      {project.description}
                    </p>

                    {/* Technology tags */}

                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="backdrop-blur-md bg-white/10 border border-white/30 text-white text-xs font-semibold px-2 py-2 rounded-lg hover:border-cyan-400/50 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Project links */}

                    <div className="flex flex-wrap gap-3">
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-4 py-2 bg-cyan-400/60 text-white text-sm font-medium rounded-lg hover:bg-cyan-400 transition-colors duration-200"
                        >
                          {project.title === "UI/UX Work"
                            ? "View Behance"
                            : project.title === "Accessible Sri Lanka"
                              ? "View Demo"
                              : "Live Demo"}
                        </a>
                      )}

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-4 py-2 backdrop-blur-md bg-white/10 text-white text-sm font-medium rounded-lg hover:bg-white/20 border border-white/30 hover:border-cyan-400/50 transition-colors duration-200"
                        >
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              </CarouselItem>
            )
          })}
        </CarouselContent>

        {/* Desktop navigation */}

        <CarouselPrevious className="hidden md:flex text-white backdrop-blur-md bg-white/10 hover:bg-white/20 hover:text-cyan-400 hover:border-cyan-400/50 border border-white/30 w-10 h-10 rounded-full items-center justify-center transition-all duration-300" />

        <CarouselNext className="hidden md:flex text-white backdrop-blur-md bg-white/10 hover:bg-white/20 hover:text-cyan-400 hover:border-cyan-400/50 border border-white/30 w-10 h-10 rounded-full items-center justify-center transition-all duration-300" />

        {/* Mobile navigation */}

        <div className="flex justify-center items-center gap-5 mt-4 md:hidden">
          <CarouselPrevious className="static translate-y-0 left-0 text-white backdrop-blur-md bg-white/10 hover:bg-white/20 hover:text-cyan-400 border border-white/30 w-11 h-11 rounded-full flex items-center justify-center" />

          <CarouselNext className="static translate-y-0 right-0 text-white backdrop-blur-md bg-white/10 hover:bg-white/20 hover:text-cyan-400 border border-white/30 w-11 h-11 rounded-full flex items-center justify-center" />
        </div>
      </Carousel>

      {/* Pagination indicators */}

      <div className="flex justify-center items-center gap-2 mt-2">
        {projects.map((project, index) => (
          <button
            key={project.title}
            onClick={() => carouselApi?.scrollTo(index)}
            aria-label={`Go to ${project.title}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              activeIndex === index
                ? "w-7 bg-gradient-to-r from-cyan-400 to-yellow-400 shadow-[0_0_10px_rgba(34,211,238,0.6)]"
                : "w-2 bg-white/30 hover:bg-cyan-400/60"
            }`}
          />
        ))}
      </div>
    </section>
  )
}
