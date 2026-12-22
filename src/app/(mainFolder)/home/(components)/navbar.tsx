
"use client"

import React, { useState, useEffect } from "react"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"

import { Menu, ChevronDown } from "lucide-react"

const navGroups = [
  {
    label: "About",
    items: [{ key: "about", label: "About Me & Education" }],
  },
  {
    label: "Work",
    items: [
      { key: "experience", label: "Work Experience" },
      { key: "projects", label: "Projects" },
    ],
  },
  {
    label: "Skills & Achievements",
    items: [
      { key: "skills", label: "Skills & Technologies" },
      { key: "certifications", label: "Certifications & Achievements" },
    ],
  },
  {
    label: "Contact Me",
    items: [{ key: "contact", label: "Contact Me" }],
  },
]

const sectionKeys = [
  "about",
  "experience",
  "skills",
  "projects",
  "certifications",
  "contact",
]

export default function HeaderNav() {
  const [selected, setSelected] = useState("about")

  const scrollToSection = (key: string) => {
    const element = document.getElementById(key)

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })

      setSelected(key)
    }
  }

  useEffect(() => {
    function onScroll() {
      const scrollPosition = window.scrollY + window.innerHeight / 3

      let currentSection = "about"

      for (const key of sectionKeys) {
        const element = document.getElementById(key)

        if (element && element.offsetTop <= scrollPosition) {
          currentSection = key
        }
      }

      setSelected(currentSection)
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()

    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const isGroupActive = (items: { key: string; label: string }[]) =>
    items.some((item) => item.key === selected)

  const hasDropdown = (group: (typeof navGroups)[number]) =>
    group.items.length > 1

  const dropdownItemStyle =
    "cursor-pointer rounded-md px-3 py-2.5 text-white bg-transparent transition-all duration-200 focus:bg-white/10 focus:text-white data-[highlighted]:bg-white/10 data-[highlighted]:text-white hover:bg-white/10 hover:text-white"

  return (
    <>
      <div className="fixed top-0 left-0 right-0 backdrop-blur-xl bg-black/30 border-b border-white/10 z-50 shadow-2xl px-6 py-4">
        <div className="flex justify-between items-center w-full max-w-7xl mx-auto">

          {/* Logo / Name */}
          <div className="text-white font-bold text-lg bg-gradient-to-r from-cyan-400 via-white to-yellow-400 bg-clip-text text-transparent">
            Amali Perera
          </div>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden sm:block">
            <NavigationMenuList className="flex justify-end gap-6">

              {navGroups.map((group) => {
                const active = isGroupActive(group.items)

                return (
                  <NavigationMenuItem key={group.label}>
                    {hasDropdown(group) ? (
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          className={`flex items-center gap-1 text-white cursor-pointer transition-all duration-300 pb-1 border-b-2 hover:text-cyan-400 outline-none ${
                            active
                              ? "border-cyan-400 text-cyan-400"
                              : "border-transparent"
                          }`}
                        >
                          {group.label}
                          <ChevronDown className="w-4 h-4" />
                        </DropdownMenuTrigger>

                        <DropdownMenuContent
                          align="center"
                          className="backdrop-blur-2xl bg-black/50 border border-white/15 rounded-xl min-w-64 mt-3 p-2 shadow-2xl"
                        >
                          {group.items.map((item) => (
                            <DropdownMenuItem
                              key={item.key}
                              onSelect={() => scrollToSection(item.key)}
                              className={`${dropdownItemStyle} ${
                                selected === item.key
                                  ? "bg-white/10 text-white"
                                  : ""
                              }`}
                            >
                              {item.label}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    ) : (
                      <span
                        onClick={() => scrollToSection(group.items[0].key)}
                        className={`text-white cursor-pointer transition-all duration-300 ease-in-out pb-1 border-b-2 hover:text-cyan-400 ${
                          active
                            ? "border-cyan-400 text-cyan-400"
                            : "border-transparent"
                        }`}
                      >
                        {group.label}
                      </span>
                    )}
                  </NavigationMenuItem>
                )
              })}

            </NavigationMenuList>
          </NavigationMenu>

          {/* Mobile Navigation */}
          <DropdownMenu>
            <DropdownMenuTrigger className="sm:hidden text-white focus:outline-none hover:text-cyan-400 transition-colors">
              <Menu className="w-6 h-6" />
            </DropdownMenuTrigger>

            <DropdownMenuContent
              side="bottom"
              align="end"
              className="backdrop-blur-2xl bg-black/60 border border-white/15 rounded-xl w-64 mt-2 p-2 shadow-2xl"
            >
              {navGroups.map((group) => (
                <React.Fragment key={group.label}>
                  {hasDropdown(group) ? (
                    <>
                      <div className="px-3 py-2 mt-1 text-xs uppercase tracking-wider text-cyan-400 font-semibold">
                        {group.label}
                      </div>

                      {group.items.map((item) => (
                        <DropdownMenuItem
                          key={item.key}
                          onSelect={() => scrollToSection(item.key)}
                          className={`${dropdownItemStyle} pl-5 ${
                            selected === item.key
                              ? "bg-white/10 text-white"
                              : ""
                          }`}
                        >
                          {item.label}
                        </DropdownMenuItem>
                      ))}
                    </>
                  ) : (
                    <DropdownMenuItem
                      onSelect={() => scrollToSection(group.items[0].key)}
                      className={`${dropdownItemStyle} font-medium`}
                    >
                      {group.label}
                    </DropdownMenuItem>
                  )}
                </React.Fragment>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

        </div>
      </div>
    </>
  )
}
