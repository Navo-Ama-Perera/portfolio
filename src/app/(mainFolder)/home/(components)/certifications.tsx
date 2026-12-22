
"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"

import {
  ArrowUpRight,
  Award,
  Code2,
  Trophy,
  X,
  ExternalLink,
  ShieldCheck,
} from "lucide-react"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"

// ================= CERTIFICATION TYPE =================

type Certification = {
  id: number
  name: string
  category: string
  issuer: string
  date?: string
  credentialId?: string
  image?: string
  description?: string
  verificationUrl?: string
  icon: React.ElementType
}

// ================= CERTIFICATION DATA =================

const certifications: Certification[] = [
  // ========== COURSES & CERTIFICATIONS ==========

  {
    id: 1,
    name: "ISO/IEC 27001:2022 Information Security Associate",
    category: "Professional Certification",
    issuer: "SkillFront",
    date: "21 December 2026",
    credentialId: "09558158170024",
    verificationUrl:
      "https://www.skillfront.com/Badges/09558158170024",
    image: "/iso.png",
    description:
      "Professional certification covering information security management principles and ISO/IEC 27001:2022 concepts.",
    icon: ShieldCheck,
  },

  {
    id: 2,
    name: "Introduction to Cybersecurity",
    category: "Professional Certification",
    issuer: "Cisco Networking Academy",
    date: "19 December 2026",
    credentialId: "993475d9-a887-4d12-b039-4e7a0faa006e",
    verificationUrl:
      "https://www.netacad.com/recognitions/verify/993475d9-a887-4d12-b039-4e7a0faa006e",
    image: "/Cyber.png",
    description:
      "An introduction to cybersecurity concepts, common threats, vulnerabilities, and security practices.",
    icon: ShieldCheck,
  },

  {
    id: 3,
    name: "Business Analysis & Process Management",
    category: "Project Certificate",
    issuer: "Coursera",
    date: "3 August 2025",
    credentialId: "0Z30H7WUJGQZ",
    verificationUrl: "https://coursera.org/verify/0Z30H7WUJGQZ",
    image: "/coursera.png",
    description:
      "Coursework focused on business analysis concepts and business process management.",
    icon: Award,
  },

  {
    id: 4,
    name: "UI / UX for Beginners",
    category: "Technical Course",
    issuer: "Great Learning Academy",
    date: "August 2024",
    credentialId: "NGFYIWEQ",
    verificationUrl:
      "https://www.mygreatlearning.com/certificate/NGFYIWEQ",
    image: "/great.png",
    description:
      "Introduction to user interface and user experience design principles.",
    icon: Award,
  },

  {
    id: 5,
    name: "Web Development",
    category: "Technical Course",
    issuer: "SoloLearn",
    date: "11 April 2024",
    credentialId: "CC-TK5JVQLR",
    image: "/sololearn.png",
    description:
      "An introductory course covering web development fundamentals.",
    icon: Code2,
  },

  {
    id: 6,
    name: "Web Design for Beginners",
    category: "Participation Certificate",
    issuer: "Center for Open & Distance Learning, University of Moratuwa",
    credentialId: "pvG3SlVeVO",
    verificationUrl:
      "https://open.uom.lk/lms/mod/customcert/verify_certificate.php?contextid=5101&code=pvG3SlVeVO&qrcode=1",
    image: "/uom.jpg",
    description:
      "Participation in a beginner-level course covering fundamental web design concepts.",
    icon: Code2,
  },

  // ========== COMPETITIONS & HACKATHONS ==========

  {
    id: 7,
    name: "Innovate with Ballerina Coding Challenge",
    category: "Coding Challenge",
    issuer: "IEEE Student Branch, University of Moratuwa with WSO2",
    date: "19 May – 20 October 2025",
    image: "/balle.png",
    description:
      "Participation in the Innovate with Ballerina Coding Challenge, organized by the IEEE Student Branch of the University of Moratuwa in collaboration with WSO2.",
    icon: Code2,
  },

  {
    id: 8,
    name: "MoraXtreme 10.0",
    category: "Competitive Programming",
    issuer: "IEEE Student Branch, University of Moratuwa",
    date: "6 October 2025",
    image: "/xtreme10.png",
    description:
      "Participation in MoraXtreme 10.0 as a member of team CodeCrusaders.",
    icon: Trophy,
  },

  {
    id: 9,
    name: "J'puraXtreme 2.0",
    category: "Competitive Programming",
    issuer: "IEEE, University of Sri Jayewardenepura",
    date: "4 October 2025",
    image: "/jpura.png",
    description:
      "Participation in J'puraXtreme 2.0 as a member of team JrShark.",
    icon: Trophy,
  },

  {
    id: 10,
    name: "HackElite 2.0",
    category: "Hackathon",
    issuer: "IEEE WIE Student Branch Affinity Group, University of Moratuwa",
    date: "26 September 2025",
    image: "/hacke.png",
    description:
      "Received an appreciation certificate for participating in HackElite 2.0 as a member of team JrSharks.",
    icon: Trophy,
  },

  {
    id: 11,
    name: "MoraXtreme 9.0",
    category: "Competitive Programming",
    issuer: "IEEE Student Branch, University of Moratuwa",
    date: "19 October 2024",
    image: "/mora9.jpg",
    description:
      "Participation in MoraXtreme 9.0 as a member of team ThreeBytes.",
    icon: Trophy,
  },

  {
    id: 12,
    name: "CodeRally 6.0 – Final 24-Hour Hackathon",
    category: "Hackathon – Advanced Tier",
    issuer: "IEEE Computer Society, IIT",
    image: "/coderally.jpg",
    description:
      "Recognition for participating in the Advanced Tier of the CodeRally 6.0 Final 24-Hour Hackathon as a member of team JrShark.",
    icon: Trophy,
  },
]

// ================= MAIN COMPONENT =================

export default function Certifications() {
  const [selectedCertificate, setSelectedCertificate] =
    useState<Certification | null>(null)

  const [api, setApi] = useState<CarouselApi>()

  const [currentPage, setCurrentPage] = useState(0)

  // Automatically divide certifications into groups of six
  const itemsPerPage = 6

  const pages = Array.from(
    { length: Math.ceil(certifications.length / itemsPerPage) },
    (_, index) =>
      certifications.slice(
        index * itemsPerPage,
        (index + 1) * itemsPerPage
      )
  )

  // ================= CAROUSEL STATE =================

  useEffect(() => {
    if (!api) return

    const updatePage = () => {
      setCurrentPage(api.selectedScrollSnap())
    }

    updatePage()

    api.on("select", updatePage)
    api.on("reInit", updatePage)

    return () => {
      api.off("select", updatePage)
      api.off("reInit", updatePage)
    }
  }, [api])

  // ================= ESCAPE KEY =================

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCertificate(null)
      }
    }

    window.addEventListener("keydown", handleEscape)

    return () => {
      window.removeEventListener("keydown", handleEscape)
    }
  }, [])

  // ================= BACKGROUND SCROLL =================

  useEffect(() => {
    document.body.style.overflow =
      selectedCertificate ? "hidden" : ""

    return () => {
      document.body.style.overflow = ""
    }
  }, [selectedCertificate])

  return (
    <section
      id="certifications"
      className="relative w-full py-8 md:py-12 overflow-hidden"
    >
      {/* BACKGROUND DECORATION */}

      <div className="absolute top-20 left-[-100px] w-72 h-72 bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="absolute bottom-10 right-[-100px] w-72 h-72 bg-yellow-400/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-5 md:px-8">

        {/* ================= SECTION HEADING ================= */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 text-cyan-300 text-xs tracking-wider uppercase mb-5">
            <Award size={14} />
            My Learning Journey
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Certifications
            <span className="text-cyan-400"> & </span>
            Achievements
          </h2>

          <p className="mt-4 text-gray-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            A collection of certifications, technical learning,
            competitions, and achievements that contribute to my
            professional journey.
          </p>

          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 via-white to-yellow-400 rounded-full mx-auto mt-6" />
        </motion.div>

        {/* ================= CERTIFICATION CAROUSEL ================= */}

        <div className="relative px-5 sm:px-10 md:px-12">

          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              loop: false,
            }}
            className="w-full min-w-0"
          >
            <CarouselContent>

              {pages.map((page, pageIndex) => (

                <CarouselItem
                  key={pageIndex}
                  className="basis-full min-w-0"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 px-1 py-2">

                    {page.map((certificate, index) => {

                      const Icon = certificate.icon

                      return (
                        <motion.button
                          key={certificate.id}
                          type="button"
                          onClick={() =>
                            setSelectedCertificate(certificate)
                          }
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.4,
                            delay: index * 0.06,
                          }}
                          whileHover={{
                            y: -3,
                            scale: 1.01,
                          }}
                          whileTap={{ scale: 0.98 }}
                          className="group w-full text-left"
                        >
                          <div className="relative flex items-center gap-3 min-h-[88px] h-full px-4 py-3 rounded-xl border border-white/10 bg-white/[0.035] backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40 hover:bg-cyan-400/[0.055] hover:shadow-[0_0_25px_rgba(34,211,238,0.07)]">

                            {/* ICON */}

                            <div className="flex items-center justify-center w-10 h-10 shrink-0 rounded-lg border border-cyan-400/15 bg-cyan-400/10 text-cyan-300 group-hover:bg-cyan-400/15 group-hover:text-cyan-200 transition-colors">
                              <Icon size={19} />
                            </div>

                            {/* CERTIFICATE NAME AND CATEGORY */}

                            <div className="flex-1 min-w-0">

                              <h3 className="text-sm font-semibold text-gray-100 leading-snug line-clamp-2 group-hover:text-cyan-300 transition-colors">
                                {certificate.name}
                              </h3>

                              <p className="text-[11px] text-gray-500 mt-1.5">
                                {certificate.category}
                              </p>

                            </div>

                            {/* ARROW */}

                            <div className="flex items-center justify-center w-8 h-8 shrink-0 rounded-full text-gray-500 group-hover:text-cyan-300 group-hover:bg-cyan-400/10 transition-all">
                              <ArrowUpRight size={17} />
                            </div>

                          </div>
                        </motion.button>
                      )
                    })}

                  </div>
                </CarouselItem>

              ))}

            </CarouselContent>

            {/* PREVIOUS ARROW */}
<CarouselPrevious className="absolute left-1/2 -translate-x-[calc(100%+8px)] top-auto bottom-[-48px] sm:left-[-38px] sm:top-1/2 sm:bottom-auto sm:translate-x-0 sm:-translate-y-1/2 h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 border-white/10 bg-[#101820] text-gray-300 hover:bg-cyan-400/10 hover:text-cyan-300 hover:border-cyan-400/30 z-10" />

{/* NEXT ARROW */}
<CarouselNext className="absolute left-1/2 translate-x-[8px] top-auto bottom-[-48px] sm:left-auto sm:right-[-38px] sm:top-1/2 sm:bottom-auto sm:translate-x-0 sm:-translate-y-1/2 h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 border-white/10 bg-[#101820] text-gray-300 hover:bg-cyan-400/10 hover:text-cyan-300 hover:border-cyan-400/30 z-10" />

          </Carousel>

        </div>

        {/* ================= ANIMATED INDICATORS ================= */}

        <div className="flex justify-center items-center gap-2 mt-14 sm:mt-6">

          {pages.map((_, index) => (

            <button
              key={index}
              type="button"
              onClick={() => api?.scrollTo(index)}
              aria-label={`Go to certification page ${index + 1}`}
              className="group flex items-center justify-center py-2"
            >
              <motion.div
                animate={{
                  width: currentPage === index ? 30 : 9,
                  opacity: currentPage === index ? 1 : 0.4,
                }}
                transition={{
                  duration: 0.35,
                  ease: "easeInOut",
                }}
                className={`h-[5px] rounded-full ${
                  currentPage === index
                    ? "bg-gradient-to-r from-cyan-400 to-yellow-400"
                    : "bg-gray-500 group-hover:bg-cyan-400"
                }`}
              />
            </button>

          ))}

        </div>

      </div>

      {/* ================= CERTIFICATE POPUP ================= */}

      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCertificate(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-md px-3 py-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 15 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
className="relative w-full max-w-md max-h-[75vh] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-2xl border border-cyan-400/20 bg-[#101820] shadow-[0_0_40px_rgba(34,211,238,0.12)]"            >

              {/* POPUP HEADER */}

              <div className="sticky top-0 z-10 flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#101820]/95 backdrop-blur-xl">

                <div className="flex items-center gap-2 text-cyan-300 text-[11px] uppercase tracking-widest">
                  <Award size={14} />
                  Certificate Details
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCertificate(null)}
                  className="flex items-center justify-center w-7 h-7 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Close certificate details"
                >
                  <X size={16} />
                </button>

              </div>

              <div className="p-3 sm:p-4">

                {/* CERTIFICATE IMAGE */}

                <div className="relative w-full aspect-[16/8] rounded-xl overflow-hidden border border-white/10 bg-white/[0.04] mb-4">

                  {selectedCertificate.image ? (
                    <Image
                      src={selectedCertificate.image}
                      alt={selectedCertificate.name}
                      fill
                      sizes="(max-width: 768px) 90vw, 400px"
                      className="object-contain p-2"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500">
                      <Award
                        size={30}
                        className="mb-2 text-cyan-400/60"
                      />
                      <p className="text-xs">
                        Certificate image not added yet
                      </p>
                    </div>
                  )}

                </div>

                {/* CERTIFICATE TITLE */}

                <div className="mb-4">

                  <span className="inline-flex px-2.5 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-[9px] uppercase tracking-wider mb-2">
                    {selectedCertificate.category}
                  </span>

                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {selectedCertificate.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-400 mt-1.5">
                    {selectedCertificate.issuer}
                  </p>

                </div>

                {/* DESCRIPTION */}

                {selectedCertificate.description && (
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-4">
                    {selectedCertificate.description}
                  </p>
                )}

                {/* CERTIFICATE INFORMATION */}

                <div className="space-y-3 border-t border-white/10 pt-3">

            

                  {/* CREDENTIAL ID + VERIFICATION LINK */}

                  {(selectedCertificate.credentialId ||
                    selectedCertificate.verificationUrl) && (

                    <div className="flex items-center justify-between gap-3 min-w-0">

                      {selectedCertificate.credentialId && (
                        <div className="flex items-center gap-2 min-w-0 flex-1">

                          <ShieldCheck
                            size={14}
                            className="text-cyan-400 shrink-0"
                          />

                          <div className="min-w-0 flex-1">
                            <p className="text-[9px] text-gray-500 uppercase tracking-wider">
                              Credential ID
                            </p>

                            <p
                              title={selectedCertificate.credentialId}
                              className="text-[11px] text-gray-200 truncate"
                            >
                              {selectedCertificate.credentialId}
                            </p>
                          </div>

                        </div>
                      )}

                      {selectedCertificate.verificationUrl && (
                        <a
                          href={selectedCertificate.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 shrink-0 px-3 py-2 rounded-lg bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-[11px] font-medium hover:bg-cyan-400/15 hover:border-cyan-400/40 transition-all"
                        >
                          Verify
                          <ExternalLink size={12} />
                        </a>
                      )}

                    </div>
                  )}

                </div>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  )
}
