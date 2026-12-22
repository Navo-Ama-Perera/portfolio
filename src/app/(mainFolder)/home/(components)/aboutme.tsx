
"use client"

import Image from "next/image"
import { useState, useEffect } from "react"
import {
  Paintbrush,
  ClipboardList,
  Code2,
  GraduationCap,
  ShieldCheck,
} from "lucide-react"
import { motion } from "framer-motion"

export default function Aboutme() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState("")
  const [isTyping, setIsTyping] = useState(true)
  const [charIndex, setCharIndex] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const animatedWords = [
      "Business Analysis",
      "Cybersecurity",
      "UI/UX Design",
      "Web Development",
    ]

    if (!mounted) return

    let timeout: NodeJS.Timeout
    const currentWord = animatedWords[currentWordIndex]

    if (isTyping) {
      if (charIndex < currentWord.length) {
        timeout = setTimeout(() => {
          setDisplayedText(currentWord.slice(0, charIndex + 1))
          setCharIndex((prev) => prev + 1)
        }, 100)
      } else {
        timeout = setTimeout(() => {
          setIsTyping(false)
        }, 1500)
      }
    } else {
      if (charIndex > 0) {
        timeout = setTimeout(() => {
          setDisplayedText(currentWord.slice(0, charIndex - 1))
          setCharIndex((prev) => prev - 1)
        }, 50)
      } else {
        setCurrentWordIndex((prev) => (prev + 1) % animatedWords.length)
        setIsTyping(true)
      }
    }

    return () => clearTimeout(timeout)
  }, [charIndex, isTyping, currentWordIndex, mounted])

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="w-full min-w-0 overflow-x-clip"
    >
      {/* About Me Section */}

      <div className="w-full px-3 sm:px-4 py-8 md:px-6 md:py-12 lg:py-24">

        <div className="w-full max-w-screen-xl mx-auto backdrop-blur-xl bg-white/5 rounded-3xl border border-white/20 shadow-2xl p-5 sm:p-8 md:p-12 relative">

          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-[1.3fr_1fr] items-center gap-8 lg:gap-10">

            {/* About Me Content */}

            <div className="w-full min-w-0 space-y-5 md:space-y-6">

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mt-2 md:mt-10 break-words">
                <span className="text-cyan-400">Hi, I am </span>
                <span className="text-yellow-400">Amali Perera</span>
              </h1>

              <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-cyan-300 min-h-[3rem] flex flex-wrap items-start gap-y-1">
                <span className="mr-2">
                  Interested in
                </span>

                <span className="inline-flex items-baseline h-[1.5em] w-full sm:w-[360px] md:w-[400px] relative overflow-hidden">
                  <span
                    className="bg-gradient-to-r from-cyan-400 via-white to-yellow-400 bg-clip-text text-transparent whitespace-nowrap font-semibold"
                    style={{
                      filter:
                        "drop-shadow(0 4px 8px rgba(34, 211, 238, 0.3))",
                    }}
                  >
                    {mounted ? displayedText : "Business Analysis"}
                  </span>

                  {mounted && displayedText && (
                    <span
                      className="absolute pointer-events-none z-10"
                      style={{
                        left: `${displayedText.length * 0.55}em`,
                        transition: "left 0.05s ease-out",
                      }}
                    >
                      {currentWordIndex === 0 && (
                        <ClipboardList className="text-white w-4 h-4" />
                      )}

                      {currentWordIndex === 1 && (
                        <ShieldCheck className="text-white w-4 h-4" />
                      )}

                      {currentWordIndex === 2 && (
                        <Paintbrush className="text-white w-4 h-4" />
                      )}

                      {currentWordIndex === 3 && (
                        <Code2 className="text-white w-4 h-4" />
                      )}
                    </span>
                  )}
                </span>
              </h2>

              {/* About Me Summary */}

              <div className="w-full min-w-0 space-y-4">

                <p className="text-cyan-100 text-base sm:text-lg md:text-xl leading-relaxed break-words">
                 I&apos;m a final-year Information Technology undergraduate with
                  hands-on real-world experience as a Business Analyst. My
                  experience includes requirements gathering, stakeholder
                  communication, business analysis, and translating business
                  needs into clear and actionable requirements.
                </p>

                <p className="text-cyan-100 text-base sm:text-lg md:text-xl leading-relaxed break-words">
             I&apos;m also developing my knowledge in cybersecurity, with an
                  interest in information security and protecting digital
                  systems. Alongside this, I enjoy exploring UI/UX design and
                  web development, bringing together analytical thinking,
                  creativity, and technology to create meaningful digital
                  experiences.
                </p>

              </div>

              <div className="pt-3 flex flex-wrap gap-4">
                <a
                  href="\Amali_Perera_CV_BA.pdf"
                  download
                  className="px-6 py-3 border-2 border-cyan-400 text-cyan-400 rounded-full font-medium hover:bg-cyan-400 hover:text-black transition duration-300"
                >
                  Download My CVs
                </a>
              </div>
            </div>

            {/* Profile Image */}

            <div className="order-first md:order-last relative w-full flex justify-center items-center mx-auto min-w-0">

              <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden flex items-center justify-center bg-[#cfcfcf] border-4 border-cyan-400/50">

                <Image
                  src="/me.jpeg"
                  alt="Amali Perera's profile picture"
                  fill
                  sizes="(max-width: 640px) 256px, (max-width: 768px) 288px, (max-width: 1024px) 320px, 384px"
                  style={{ objectFit: "cover" }}
                  className="object-cover"
                />

              </div>

            </div>

          </div>
        </div>
      </div>

      {/* Education Section */}

      <section className="py-12 md:py-16 lg:py-12 max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-6">

        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 text-cyan-300 text-xs tracking-wider uppercase mb-5">

            <GraduationCap size={14} />

            My Academic Journey

          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-white">
            My <span className="text-cyan-400">Education</span> Milestone
          </h2>

          <p className="mt-4 text-gray-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            My academic background and educational achievements.
          </p>

          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 via-white to-yellow-400 rounded-full mx-auto mt-6" />

        </motion.div>

        <div className="relative max-w-4xl mx-auto">

          <motion.div
            className="absolute left-1/2 -translate-x-0.5 top-0 w-1 bg-gradient-to-b from-cyan-400 to-transparent"
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            transition={{ duration: 2, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
          />

          <div className="space-y-16 sm:space-y-20">

            {/* University of Moratuwa */}

            <motion.div
              className="relative flex justify-center md:justify-start"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true, margin: "-50px" }}
            >

              <motion.div
                className="absolute left-1/2 -translate-x-1/2 top-6 w-4 h-4 bg-cyan-400 rounded-full border-4 border-gray-900 z-10"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.4, delay: 0.4 }}
                viewport={{ once: true }}
              />

              <div className="w-full max-w-sm sm:max-w-md md:max-w-lg md:w-5/12 md:pr-8 md:text-right pt-2">
                <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-cyan-400/30 hover:border-cyan-400/70 transition-all duration-300 shadow-xl shadow-cyan-400/30 flex items-start gap-4">

                  <div className="flex-shrink-0 w-18 h-19 rounded-lg overflow-hidden border border-gray-700">
                    <Image
                      src="/mora.png"
                      alt="University of Moratuwa Logo"
                      width={80}
                      height={80}
                      className="object-contain"
                    />
                  </div>

                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-cyan-400 mb-2">
                      University of Moratuwa
                    </h3>

                    <p className="text-gray-400 text-sm mb-3">
                      2023 – 2027 (Expected)
                    </p>

                    <div className="space-y-1">
                      <p className="text-gray-300 font-medium">
                        BSc. (Hons) Information Technology
                      </p>
                      <p className="text-gray-200">Undergraduate</p>
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>

            {/* Rajasinghe Central College */}

            <motion.div
              className="relative flex justify-center md:justify-end"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true, margin: "-50px" }}
            >

              <motion.div
                className="absolute left-1/2 -translate-x-1/2 top-6 w-4 h-4 bg-cyan-400 rounded-full border-4 border-gray-900 z-10"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.4, delay: 0.6 }}
                viewport={{ once: true }}
              />

              <div className="w-full max-w-sm sm:max-w-md md:max-w-lg md:w-5/12 md:pl-8 pt-2">
                <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-cyan-400/30 hover:border-cyan-400/70 transition-all duration-300 shadow-xl shadow-cyan-400/30 flex items-start gap-4">

                  <div className="flex-shrink-0 w-18 h-18 rounded-lg overflow-hidden border border-gray-700">
                    <Image
                      src="/hrcc.png"
                      alt="Rajasinghe Central College Logo"
                      width={80}
                      height={80}
                      className="object-contain"
                    />
                  </div>

                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-cyan-400 mb-2">
                      Rajasinghe Central College Hanwella
                    </h3>

                    <p className="text-gray-400 text-sm mb-3">
                      2018–2020
                    </p>

                    <div className="space-y-1">
                      <p className="text-gray-300 font-medium">
                        G.C.E Advanced Level
                      </p>
                      <p className="text-gray-200">
                        Biology (A) Chemistry (B) Physics (B)
                      </p>
                      <p className="text-gray-200">Z Score: 1.8062</p>
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>

            {/* Christ King College */}

            <motion.div
              className="relative flex justify-center md:justify-start"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true, margin: "-50px" }}
            >

              <motion.div
                className="absolute left-1/2 -translate-x-1/2 top-6 w-4 h-4 bg-cyan-400 rounded-full border-4 border-gray-900 z-10"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.4, delay: 0.8 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="absolute inset-0 bg-cyan-400 rounded-full"
                  animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
                  transition={{
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                  }}
                />
              </motion.div>

              <div className="w-full max-w-sm sm:max-w-md md:max-w-lg md:w-5/12 md:pr-8 md:text-right pt-2">
                <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-cyan-400/30 hover:border-cyan-400/70 transition-all duration-300 shadow-xl shadow-cyan-400/30 flex items-start gap-4">

                  <div className="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border border-gray-700">
                    <Image
                      src="/ckc.png"
                      alt="Christ King College Logo"
                      width={80}
                      height={80}
                      className="object-contain"
                    />
                  </div>

                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-cyan-400 mb-2">
                      Christ King College Pannipitiya
                    </h3>

                    <p className="text-gray-400 text-sm mb-3">
                      2007–2018
                    </p>

                    <div className="space-y-1">
                      <p className="text-gray-300 font-medium">
                        G.C.E Ordinary Level
                      </p>
                      <p className="text-gray-200">8A 1B</p>
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </motion.div>
  )
}
