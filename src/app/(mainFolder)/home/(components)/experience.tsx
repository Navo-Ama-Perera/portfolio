
"use client"

import Image from "next/image"
import { useRef, useState } from "react"
import {
  motion,
  AnimatePresence,
  useInView,
} from "framer-motion"

import {
  BriefcaseBusiness,
  CalendarDays,
  ExternalLink,
  ChevronDown,
  CheckCircle2,
  Network,
  ShieldCheck,
  Workflow,
} from "lucide-react"


const projects = [
  {
    title: "EnerJobs",
    subtitle: "Polish Energy Sector Job Portal",
    type: "Client Project",
    icon: Network,
    description:
      "Contributed to the analysis and documentation of a job portal designed for the Polish energy sector.",
    contributions: [
      "Gathered and analysed functional requirements.",
      "Prepared project documentation and functional specifications.",
      "Created class diagrams to represent system structure.",
      "Contributed to risk register and RACI/DACI documentation.",
    ],
    technologies: [
      "Business Analysis",
      "Requirements Engineering",
      "UML",
      "Documentation",
    ],
  },
  {
    title: "LeadXO",
    subtitle: "Multi-Tenant Messaging SaaS Platform",
    type: "Product Development",
    icon: Workflow,
    description:
      "Worked on a multi-tenant messaging platform integrating communication channels such as WhatsApp, Instagram, and Messenger.",
    contributions: [
      "Prepared Functional Requirement Documents (FRDs).",
      "Analysed Meta platform integration requirements and architecture.",
      "Supported User Acceptance Testing (UAT) and quality assurance.",
      "Researched AI/LLM integration and cost considerations.",
      "Created UI prototypes to communicate proposed features.",
    ],
    technologies: [
      "SaaS",
      "Meta API",
      "FRD",
      "UAT",
      "UI Prototyping",
      "AI/LLM Research",
    ],
  },
  {
    title: "Food Safety Management System",
    subtitle: "Digital Food Safety Management",
    type: "Product Development",
    icon: ShieldCheck,
    description:
      "Contributed to the analysis and documentation of a digital system supporting food safety management processes.",
    contributions: [
      "Prepared functional documentation for system features.",
      "Analysed role-based functionalities and user requirements.",
      "Worked on UI flows and dashboard requirements.",
      "Researched IoT-related possibilities for the system.",
    ],
    technologies: [
      "Business Analysis",
      "Functional Documentation",
      "Role-Based Access",
      "UI Flow Design",
    ],
  },
]


const highlights = [
  "Requirements Gathering",
  "Business Analysis",
  "Functional Documentation",
  "UAT",
  "Stakeholder Communication",
  "Domain Modelling",
  "Project Coordination",
]


export default function Experience() {
  const sectionRef = useRef(null)

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.1,
  })

  const [activeProject, setActiveProject] = useState<number | null>(0)

  const toggleProject = (index: number) => {
    setActiveProject(activeProject === index ? null : index)
  }


  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full py-10 md:py-20"
    >

      <div className="max-w-7xl mx-auto px-5 md:px-8">


        {/* ================= SECTION HEADING ================= */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 text-cyan-300 text-xs tracking-wider uppercase mb-5">

            <BriefcaseBusiness size={14} />

            My Professional Journey

          </div>


          <h2 className="text-3xl md:text-5xl font-bold text-white">

            Work

            <span className="text-cyan-400"> Experience</span>

          </h2>


          <p className="mt-4 text-gray-400 text-sm md:text-base max-w-2xl mx-auto">
            My industry experience and selected project contributions.
          </p>

<div className="w-20 h-1 bg-gradient-to-r from-cyan-400 via-white to-yellow-400 rounded-full mx-auto mt-6" />

        </motion.div>



        {/* ================= MAIN CONTENT ================= */}

        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.35fr] gap-8 lg:gap-10 items-start">


          {/* ================= COMPANY / EXPERIENCE CARD ================= */}

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:sticky lg:top-28"
          >

            <div className="relative overflow-hidden rounded-3xl border border-cyan-400/20 bg-white/[0.03] backdrop-blur-xl p-6 md:p-7">

              <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-400/10 blur-[80px] rounded-full pointer-events-none" />


              {/* Company header */}

              <div className="relative flex items-center gap-4 mb-7">

                <div className="w-16 h-16 shrink-0 rounded-2xl bg-white p-2 flex items-center justify-center overflow-hidden">

                  <Image
                    src="/icieos.jpg"
                    alt="ICIEOS logo"
                    width={100}
                    height={100}
                    className="w-full h-full object-contain"
                  />

                </div>


                <div>

                  <p className="text-xs uppercase tracking-widest text-cyan-400 mb-1">
                    Professional Experience
                  </p>

                  <h3 className="text-lg md:text-xl font-bold text-white">
                    Business Analyst Intern
                  </h3>

                  <p className="text-sm text-gray-400">
                    ICIEOS (PVT) LTD
                  </p>

                </div>

              </div>



              {/* Internship details */}

              <div className="relative space-y-4 mb-7">

                <div className="flex items-center gap-3 text-sm text-gray-300">

                  <CalendarDays size={17} className="text-cyan-400 shrink-0" />

                  <span>19 January 2026 – 17 July 2026</span>

                </div>


                <div className="flex items-center gap-3 text-sm text-gray-300">

                  <BriefcaseBusiness size={17} className="text-cyan-400 shrink-0" />

                  <span>6 Months</span>

                </div>


                <div className="flex items-center gap-3 text-sm">

                  <CheckCircle2 size={17} className="text-green-400 shrink-0" />

                  <span className="text-green-400">Completed</span>

                </div>

              </div>



              <div className="h-px bg-white/10 mb-6" />


              {/* About experience */}

              <div className="relative mb-7">

                <h4 className="text-sm font-semibold text-white mb-3">
                  About My Experience
                </h4>

                <p className="text-sm leading-7 text-gray-400">
                  Gained hands-on experience as a Business Analyst, working
                  with real-world requirements, product documentation,
                  project coordination, and stakeholder needs across
                  different projects.
                </p>

              </div>



              {/* Key areas */}

              <div className="relative">

                <h4 className="text-sm font-semibold text-white mb-4">
                  Key Areas
                </h4>


                <div className="flex flex-wrap gap-2">

                  {highlights.map((item, index) => (

                    <span
                      key={index}
                      className="px-3 py-2 text-xs text-gray-300 rounded-full border border-white/10 bg-white/[0.04] hover:border-cyan-400/40 hover:text-cyan-300 transition-colors"
                    >
                      {item}
                    </span>

                  ))}

                </div>

              </div>

            </div>

          </motion.div>



          {/* ================= PROJECT ACCORDIONS ================= */}

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
          >

            {/* Project heading */}

            <div className="mb-6">

              <h3 className="text-xl md:text-2xl font-bold text-white">
                Projects <span className="text-cyan-400">& Contributions</span>
              </h3>

              <p className="text-sm text-gray-500 mt-2">
                Selected work and responsibilities.
              </p>

            </div>



            {/* Accordion list */}

            <div className="space-y-4">

              {projects.map((project, index) => {

                const Icon = project.icon

                const isActive = activeProject === index

                return (

                  <motion.div
                    key={project.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                      duration: 0.5,
                      delay: 0.3 + index * 0.12,
                    }}
                    className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
                      isActive
                        ? "border-cyan-400/40 bg-cyan-400/[0.05] shadow-[0_0_25px_rgba(34,211,238,0.07)]"
                        : "border-white/10 bg-white/[0.025] hover:border-cyan-400/25"
                    }`}
                  >


                    {/* Accordion trigger */}

                    <button
                      type="button"
                      onClick={() => toggleProject(index)}
                      className="w-full flex items-center gap-4 p-5 md:p-6 text-left"
                    >

                      <div className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center transition-colors ${
                        isActive
                          ? "bg-cyan-400/15 text-cyan-300"
                          : "bg-white/[0.06] text-gray-400"
                      }`}>

                        <Icon size={22} />

                      </div>



                      <div className="flex-1 min-w-0">

                        <div className="flex flex-wrap items-center gap-2 mb-1">

                          <h4 className="text-base md:text-lg font-semibold text-white">
                            {project.title}
                          </h4>

                          <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full border border-cyan-400/20 bg-cyan-400/5 text-cyan-300">
                            {project.type}
                          </span>

                        </div>

                        <p className="text-xs md:text-sm text-gray-400">
                          {project.subtitle}
                        </p>

                      </div>



                      <ChevronDown
                        size={20}
                        className={`shrink-0 text-gray-400 transition-transform duration-300 ${
                          isActive ? "rotate-180 text-cyan-400" : ""
                        }`}
                      />

                    </button>



                    {/* Accordion content */}

                    <AnimatePresence initial={false}>

                      {isActive && (

                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >

                          <div className="px-5 md:px-6 pb-6 pl-[4.5rem] md:pl-[5.5rem]">


                            <p className="text-sm leading-7 text-gray-400 mb-5">
                              {project.description}
                            </p>



                            {/* Contributions */}

                            <h5 className="text-sm font-semibold text-white mb-3">
                              Key Contributions
                            </h5>


                            <ul className="space-y-3 mb-6">

                              {project.contributions.map((item, contributionIndex) => (

                                <li
                                  key={contributionIndex}
                                  className="flex items-start gap-3 text-sm text-gray-400 leading-relaxed"
                                >

                                  <CheckCircle2
                                    size={16}
                                    className="text-cyan-400 shrink-0 mt-0.5"
                                  />

                                  <span>{item}</span>

                                </li>

                              ))}

                            </ul>



                            {/* Skills and tools */}

                            <h5 className="text-sm font-semibold text-white mb-3">
                              Skills & Areas
                            </h5>


                            <div className="flex flex-wrap gap-2">

                              {project.technologies.map((technology, technologyIndex) => (

                                <span
                                  key={technologyIndex}
                                  className="px-3 py-1.5 text-xs rounded-lg bg-white/[0.05] border border-white/10 text-gray-300"
                                >
                                  {technology}
                                </span>

                              ))}

                            </div>

                          </div>

                        </motion.div>

                      )}

                    </AnimatePresence>

                  </motion.div>

                )

              })}

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  )
}
