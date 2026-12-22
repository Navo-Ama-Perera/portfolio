
"use client"
import type { EmblaCarouselType } from "embla-carousel"
import {
  MessageCircle,
  Puzzle,
  Users,
  RefreshCw,
  Clock,
  Brain,
  Ear,
  Heart,
  Palette,
  Crown,
  Lightbulb,
  Laptop2Icon,
  HandshakeIcon,
} from "lucide-react"

import { useRef, useState, useEffect, useCallback } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

// ================= SOFT SKILLS =================

const softSkills = [
  {
    name: "Communication",
    icon: MessageCircle,
    description:
      "Connecting ideas, understanding requirements and communicating effectively with different stakeholders.",
  },
  {
    name: "Problem-solving",
    icon: Puzzle,
    description:
      "Analysing challenges, identifying possible solutions and approaching problems with a practical mindset.",
  },
  {
    name: "Teamwork & Collaboration",
    icon: Users,
    description:
      "Working collaboratively, sharing ideas and contributing towards common team goals.",
  },
  {
    name: "Adaptability",
    icon: RefreshCw,
    description:
      "Adjusting to changing requirements, embracing new challenges and continuously learning.",
  },
  {
    name: "Stakeholder Management",
    icon: HandshakeIcon,
    description:
      "Understanding stakeholder expectations, managing communication and maintaining effective working relationships.",
  },
  {
    name: "Time Management",
    icon: Clock,
    description:
      "Prioritising responsibilities, organising tasks and managing deadlines effectively.",
  },
  {
    name: "Critical Thinking",
    icon: Brain,
    description:
      "Evaluating information, questioning assumptions and making thoughtful decisions.",
  },
  {
    name: "Active Listening",
    icon: Ear,
    description:
      "Understanding different perspectives, paying attention to details and responding thoughtfully.",
  },
  {
    name: "Empathy",
    icon: Heart,
    description:
      "Considering different perspectives and understanding the needs of others.",
  },
  {
    name: "Creativity",
    icon: Palette,
    description:
      "Exploring fresh ideas and approaching challenges with creative thinking.",
  },
  {
    name: "Leadership",
    icon: Crown,
    description:
      "Taking initiative, supporting others and contributing towards shared objectives.",
  },
]

// ================= TECH CATEGORIES =================

const techCategories = [
  {
    category: "Frontend",
    description: "Building responsive and interactive user interfaces.",
    tools: [
      { name: "HTML", icon: "/html.svg" },
      { name: "CSS", icon: "/css.svg" },
      { name: "JavaScript", icon: "/js.svg" },
      { name: "React", icon: "/react.png" },
      { name: "React Native", icon: "/native.png" },
      { name: "Next.js", icon: "/next.svg" },
    ],
  },
  {
    category: "Backend",
    description: "Programming languages and backend technologies.",
    tools: [
      { name: "NestJS", icon: "/nest.svg" },
      { name: "Java (OOP)", icon: "/java.svg" },
      { name: "Python", icon: "/py.jpg" },
    ],
  },
  {
    category: "Database",
    description: "Working with relational and NoSQL databases.",
    tools: [
      { name: "MySQL", icon: "/mysql.svg" },
      { name: "MongoDB", icon: "/mongo.png" },
    ],
  },
  {
    category: "UI/UX & Design",
    description: "Creating user-friendly interfaces and design concepts.",
    tools: [
      { name: "Canva", icon: "/canva.svg" },
      { name: "Figma", icon: "/figma.svg" },
      { name: "Lovable", icon: "/lovable.jpg" },
    ],
  },
  {
    category: "Tools & Collaboration",
    description: "Tools for development, project management and teamwork.",
    tools: [
      { name: "GitHub", icon: "/git.png" },
      { name: "VS Code", icon: "/vs.png" },
      { name: "Jira", icon: "/jira.png" },
      { name: "ClickUp", icon: "/click.png" },
      { name: "Confluence", icon: "/confluence.jpg" },
    ],
  },
]

export default function SkillsSection() {
  const skillRef = useRef<HTMLDivElement | null>(null)
  const toolsRef = useRef<HTMLDivElement | null>(null)

  const isSkillInView = useInView(skillRef, {
    once: true,
    margin: "-100px",
  })

  const isToolsInView = useInView(toolsRef, {
    once: true,
    margin: "-100px",
  })

  // Soft skills carousel state
  const [activeSkillIndex, setActiveSkillIndex] = useState(0)
 const [skillCarouselApi, setSkillCarouselApi] = useState<EmblaCarouselType | null>(null)

const handleSkillCarouselApi = useCallback((api: EmblaCarouselType | undefined) => {
  setSkillCarouselApi(api ?? null)
}, [])

  useEffect(() => {
    if (!skillCarouselApi) return

    const updateActiveIndex = () => {
      setActiveSkillIndex(skillCarouselApi.selectedScrollSnap())
    }

    updateActiveIndex()
    skillCarouselApi.on("select", updateActiveIndex)

    return () => {
      skillCarouselApi.off("select", updateActiveIndex)
    }
  }, [skillCarouselApi])

  // Tech arsenal carousel state
  const [activeTechIndex, setActiveTechIndex] = useState(0)
const [techCarouselApi, setTechCarouselApi] = useState<EmblaCarouselType | null>(null)

const handleTechCarouselApi = useCallback((api: EmblaCarouselType | undefined) => {
  setTechCarouselApi(api ?? null)
}, [])

  useEffect(() => {
    if (!techCarouselApi) return

    const updateActiveIndex = () => {
      setActiveTechIndex(techCarouselApi.selectedScrollSnap())
    }

    updateActiveIndex()
    techCarouselApi.on("select", updateActiveIndex)

    return () => {
      techCarouselApi.off("select", updateActiveIndex)
    }
  }, [techCarouselApi])

  return (
    <div className="py-4">

      {/* ================= SOFT SKILLS ================= */}

      <motion.section
        ref={skillRef}
        initial={{ opacity: 0, y: 100 }}
        animate={isSkillInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="w-full py-6 md:py-10 flex flex-col items-center justify-center"
      >
        <div className="container min-w-0 px-4 md:px-6 text-center space-y-6">

          {/* ================= SECTION HEADING ================= */}

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 text-cyan-300 text-xs tracking-wider uppercase mb-5">
              <Lightbulb size={14} />
              Beyond Technical Skills
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-white">
              What I <span className="text-cyan-400">Bring</span> to the Table
            </h2>

            <p className="mt-4 text-gray-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              The interpersonal strengths that shape how I work and collaborate.
            </p>

            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 via-white to-yellow-400 rounded-full mx-auto mt-6" />
          </motion.div>

          {/* Soft Skills Carousel */}

          <Carousel
            setApi={handleSkillCarouselApi}
            opts={{
              align: "center",
              loop: true,
              slidesToScroll: 1,
            }}
            className="w-full min-w-0 max-w-6xl mx-auto relative"
          >
            <CarouselContent className="-ml-4 py-8">

              {softSkills.map((skill, index) => {
                const isActive = activeSkillIndex === index
                const IconComponent = skill.icon

                return (
                  <CarouselItem
                    key={skill.name}
className="pl-8 pr-6 basis-full md:basis-1/2 lg:basis-1/3"      >
                    <motion.div
                      animate={{
                        scale: isActive ? 1.04 : 0.91,
                        y: isActive ? -8 : 0,
                        opacity: isActive ? 1 : 0.68,
                      }}
                      transition={{
                        duration: 0.45,
                        ease: "easeInOut",
                      }}
                      className={`relative h-full min-h-[290px] sm:min-h-[310px] rounded-2xl p-6 sm:p-7 flex flex-col items-center justify-center text-center backdrop-blur-xl shadow-2xl transition-all duration-300 ${
                        isActive
                          ? "bg-white/10 border-2 border-cyan-400 shadow-cyan-400/20"
                          : "bg-white/5 border border-white/15 hover:border-cyan-400/50"
                      }`}
                    >

                      {/* Active Card Glow */}

                      {isActive && (
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400/10 via-transparent to-yellow-400/10 pointer-events-none" />
                      )}

                      <div className="relative z-10 flex flex-col items-center">

                        {/* Decorative Icon */}

                        <motion.div
                          animate={
                            isActive
                              ? { scale: [1, 1.08, 1] }
                              : { scale: 1 }
                          }
                          transition={{
                            duration: 2,
                            repeat: isActive ? Infinity : 0,
                            ease: "easeInOut",
                          }}
                          className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl flex items-center justify-center mb-7 border transition-all duration-300 ${
                            isActive
                              ? "bg-cyan-400/15 border-cyan-400/40"
                              : "bg-white/5 border-white/10"
                          }`}
                        >
                          <IconComponent
                            className={`w-10 h-10 sm:w-12 sm:h-12 ${
                              isActive
                                ? "text-cyan-400"
                                : "text-gray-300"
                            }`}
                            strokeWidth={1.5}
                          />
                        </motion.div>

                        {/* Skill Name */}

                        <h3
                          className={`text-xl sm:text-2xl font-bold mb-4 transition-colors duration-300 ${
                            isActive ? "text-cyan-400" : "text-white"
                          }`}
                        >
                          {skill.name}
                        </h3>

                        {/* Skill Description */}

                        <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-xs">
                          {skill.description}
                        </p>

                      </div>

                    </motion.div>
                  </CarouselItem>
                )
              })}

            </CarouselContent>

            {/* Desktop Navigation Buttons */}

            <CarouselPrevious className="hidden md:flex text-white backdrop-blur-md bg-white/10 hover:bg-white/20 hover:text-cyan-400 hover:border-cyan-400/50 border border-white/30 w-11 h-11 rounded-full items-center justify-center transition-all duration-300" />

            <CarouselNext className="hidden md:flex text-white backdrop-blur-md bg-white/10 hover:bg-white/20 hover:text-cyan-400 hover:border-cyan-400/50 border border-white/30 w-11 h-11 rounded-full items-center justify-center transition-all duration-300" />

            {/* Mobile Navigation Buttons */}

            <div className="flex justify-center items-center gap-5 mt-4 md:hidden">
              <CarouselPrevious className="static translate-y-0 left-0 text-white backdrop-blur-md bg-white/10 hover:bg-white/20 hover:text-cyan-400 border border-white/30 w-11 h-11 rounded-full flex items-center justify-center" />

              <CarouselNext className="static translate-y-0 right-0 text-white backdrop-blur-md bg-white/10 hover:bg-white/20 hover:text-cyan-400 border border-white/30 w-11 h-11 rounded-full flex items-center justify-center" />
            </div>

            {/* Soft Skills Carousel Indicators */}

            <div className="flex justify-center items-center gap-2 mt-6">
              {softSkills.map((skill, index) => (
                <button
                  key={skill.name}
                  onClick={() => skillCarouselApi?.scrollTo(index)}
                  aria-label={`Go to ${skill.name}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeSkillIndex === index
                      ? "w-7 bg-gradient-to-r from-cyan-400 to-yellow-400 shadow-[0_0_10px_rgba(34,211,238,0.6)]"
                      : "w-2 bg-white/30 hover:bg-cyan-400/60"
                  }`}
                />
              ))}
            </div>

          </Carousel>

        </div>
      </motion.section>


      {/* ================= TECH ARSENAL ================= */}

      <motion.section
        ref={toolsRef}
        initial={{ opacity: 0, y: 100 }}
        animate={isToolsInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="w-full py-6 md:py-10 text-white flex flex-col items-center justify-center"
      >
        <div className="container min-w-0 px-4 md:px-6 text-center space-y-6">

          {/* ================= SECTION HEADING ================= */}

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-2 px-2 py-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 text-cyan-300 text-xs tracking-wider uppercase mb-2">
              <Laptop2Icon size={14} />
              My Technical Toolkit
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-white">
              My <span className="text-cyan-400">Tech</span> Arsenal
            </h2>

            <p className="mt-4 text-gray-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              Technologies and tools I use to bring ideas to life.
            </p>

            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 via-white to-yellow-400 rounded-full mx-auto mt-3" />

          </motion.div>

          {/* Tech Arsenal Carousel */}

          <Carousel
            setApi={handleTechCarouselApi}
            opts={{
              align: "center",
              loop: true,
              slidesToScroll: 1,
            }}
            className="w-full min-w-0 max-w-6xl mx-auto relative"
          >

            <CarouselContent className="-ml-4 py-8">

              {techCategories.map((section, sectionIndex) => {
                const isActive = activeTechIndex === sectionIndex

                return (
                  <CarouselItem
                    key={section.category}
className="pl-8 pr-6 basis-full md:basis-1/2 lg:basis-1/3"                  >

                    <motion.div
                      animate={{
                        scale: isActive ? 1.04 : 0.91,
                        y: isActive ? -8 : 0,
                        opacity: isActive ? 1 : 0.72,
                      }}
                      transition={{
                        duration: 0.45,
                        ease: "easeInOut",
                      }}
                      className={`h-full min-h-[340px] backdrop-blur-xl rounded-2xl p-5 sm:p-6 shadow-2xl relative transition-all duration-300 ${
                        isActive
                          ? "bg-white/10 border-2 border-cyan-400 shadow-cyan-400/20"
                          : "bg-white/5 border border-white/20 hover:border-cyan-400/50"
                      }`}
                    >

                      {/* Card Glow */}

                      {isActive && (
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400/10 via-transparent to-yellow-400/5 pointer-events-none" />
                      )}

                      <div className="relative z-10">

                        {/* Category Heading */}

                        <div className="flex items-center justify-center gap-2 mb-2">
                          <h3
                            className={`text-xl md:text-2xl font-bold transition-colors ${
                              isActive
                                ? "text-cyan-400"
                                : "text-white"
                            }`}
                          >
                            {section.category}
                          </h3>
                        </div>

                        <p className="text-gray-400 text-xs sm:text-sm mb-6 min-h-[36px]">
                          {section.description}
                        </p>

                        {/* Technology Icons */}

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-3 gap-y-5">

                          {section.tools.map((tool, toolIndex) => (
                            <motion.div
                              key={tool.name}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={
                                isToolsInView
                                  ? { opacity: 1, scale: 1 }
                                  : {}
                              }
                              transition={{
                                duration: 0.4,
                                delay: toolIndex * 0.05,
                              }}
                              className="flex flex-col items-center group"
                            >

                              <div
                                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center shadow-lg border transition-all duration-300 ${
                                  isActive
                                    ? "bg-white/10 border-cyan-400/50 group-hover:bg-cyan-400/15"
                                    : "bg-white/10 border-white/20 group-hover:border-cyan-400/70"
                                }`}
                              >
                                <Image
                                  src={tool.icon}
                                  alt={tool.name}
                                  width={40}
                                  height={40}
                                  className="object-contain w-9 h-9 sm:w-10 sm:h-10"
                                />
                              </div>

                              <span className="text-xs sm:text-sm font-medium text-gray-300 group-hover:text-cyan-400 text-center mt-2 transition-colors duration-300">
                                {tool.name}
                              </span>

                            </motion.div>
                          ))}

                        </div>

                      </div>
                    </motion.div>

                  </CarouselItem>
                )
              })}

            </CarouselContent>

            {/* Desktop Navigation Arrows */}

            <CarouselPrevious className="hidden md:flex text-white backdrop-blur-md bg-white/10 hover:bg-white/20 hover:text-cyan-400 hover:border-cyan-400/50 border border-white/30 w-11 h-11 rounded-full items-center justify-center transition-all duration-300" />

            <CarouselNext className="hidden md:flex text-white backdrop-blur-md bg-white/10 hover:bg-white/20 hover:text-cyan-400 hover:border-cyan-400/50 border border-white/30 w-11 h-11 rounded-full items-center justify-center transition-all duration-300" />

            {/* Mobile Navigation Arrows */}

            <div className="flex justify-center items-center gap-5 mt-4 md:hidden">
              <CarouselPrevious className="static translate-y-0 left-0 text-white backdrop-blur-md bg-white/10 hover:bg-white/20 hover:text-cyan-400 border border-white/30 w-11 h-11 rounded-full flex items-center justify-center" />

              <CarouselNext className="static translate-y-0 right-0 text-white backdrop-blur-md bg-white/10 hover:bg-white/20 hover:text-cyan-400 border border-white/30 w-11 h-11 rounded-full flex items-center justify-center" />
            </div>

            {/* Tech Arsenal Carousel Indicators */}

            <div className="flex justify-center items-center gap-2 mt-6">
              {techCategories.map((section, index) => (
                <button
                  key={section.category}
                  onClick={() => techCarouselApi?.scrollTo(index)}
                  aria-label={`Go to ${section.category}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeTechIndex === index
                      ? "w-7 bg-gradient-to-r from-cyan-400 to-yellow-400 shadow-[0_0_10px_rgba(34,211,238,0.6)]"
                      : "w-2 bg-white/30 hover:bg-cyan-400/60"
                  }`}
                />
              ))}
            </div>

          </Carousel>

        </div>
      </motion.section>

    </div>
  )
}
