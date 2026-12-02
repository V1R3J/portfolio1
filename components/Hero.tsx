"use client"

import { useEffect, useState } from "react"
import GhostFibers from "./ui/ghostfibers"
import TechText from "./ui/TechText"

// Simple media query hook
const useMediaQuery = (query: string) => {
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    const mql = window.matchMedia(query)
    const update = () => setMatches(mql.matches)
    update()
    mql.addEventListener("change", update)
    return () => mql.removeEventListener("change", update)
  }, [query])

  return matches
}

// Viewport width, used to size the name
const useViewportWidth = () => {
  const [width, setWidth] = useState(1024)

  useEffect(() => {
    const update = () => setWidth(window.innerWidth)
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])

  return width
}

// Background registry: add your new animations here later.
const backgrounds = [
  { id: "fibers", label: "Ghost fibers" },
  { id: "bg-2", label: "Background 2 (coming soon)" },
  { id: "bg-3", label: "Background 3 (coming soon)" },
]

const Hero = () => {
  const isMobile = useMediaQuery("(max-width: 767px)")
  const isTouch = useMediaQuery("(hover: none)")
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)")
  const vw = useViewportWidth()
  const [active, setActive] = useState(0)

  // "Viraj Bhatia" is ~6.5em wide, so size the font from the available width
  const available = Math.min(vw - 40, 1000)
  const nameSize = Math.max(44, Math.min(150, Math.round(available / 6.6)))
  // Gap between the hero's vertical center (where the name sits) and the byline
  const bylineOffset = Math.round(nameSize * 0.8)

  const renderBackground = () => {
    switch (backgrounds[active].id) {
      case "fibers":
        return (
          <GhostFibers
            glowColor="#8b5cf6"
            lineColor="#dfd1fc"
            secondaryColor="#6f4ac5"
            fiberStyle="dots"
            gradient="depth"
            hoverEffect="focus"
            intro
            lightMode={false}
            layers={isMobile ? 2 : 3}
            threads={isMobile ? 40 : 72}
            particles={isMobile ? 0.25 : 0.5}
            sparkle={isMobile ? 0.25 : 0.5}
            grain={isMobile ? 0 : 0.06}
            scale={isMobile ? 0.8 : 1}
            speed={reduceMotion ? 0.1 : 0.5}
            flow={reduceMotion ? 0.1 : 0.4}
            rollSpeed={reduceMotion ? 0.03 : 0.15}
            mouseInteraction={!isTouch}
            pulseOnClick={!isTouch}
            mouseStrength={1}
            twist={1.2}
            depthOfField={0.85}
            waves={1}
            volume={0.7}
            spread={1}
            rotation={18}
            perspective={0.65}
            density={1}
            thickness={1}
            tips={0}
            foldGlow={1}
            focusDepth={0}
            glow={0.8}
            brightness={1}
            vignette={0.3}
          />
        )
      // case "bg-2": return <YourSecondBackground />
      // case "bg-3": return <YourThirdBackground />
      default:
        return (
          <div className="h-full w-full bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.15),transparent_60%)]" />
        )
    }
  }

  return (
    <section
      id="hero"
      className="relative w-full min-h-[max(100svh,640px)] overflow-hidden border-b border-violet-400/20 bg-black"
    >
      {/* Layer 0: animated background */}
      <div className="absolute inset-0 z-0 h-full w-full">{renderBackground()}</div>

      {/* Fade into black at the bottom so the section edge reads cleanly */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-24 bg-gradient-to-t from-black to-transparent sm:h-32" />

      {/* Layer 1: TechText canvas covers the WHOLE hero, so letters can be dragged anywhere */}
      <div
        className="absolute inset-0 z-10 text-white"
        style={{ touchAction: "pan-y" }}
      >
        <h1 className="sr-only">Viraj Bhatia</h1>
        <TechText
          text="Viraj Bhatia"
          fontWeight={700}
          fontSize={nameSize}
          reveal="letter"
          dashLength={4}
          dashGap={2}
          specks={reduceMotion ? 0 : isMobile ? 6 : 10}
          intro="none"
          introDuration={2}
          clickKick={false}
          guides
          fontFamily=""
          letterSpacing={-0.05}
          accentColor="#a78bfa"
          reach={isMobile ? 120 : 180}
          softness={0.7}
          lineStyle="dashed"
          strokeWidth={1.5}
          speed={reduceMotion ? 0.3 : 0.8}
          bounce={0.3}
          selection
          labels
          color="#ffffff"
          align="center"
          draggable
          sweep={true}
        />
      </div>

      {/* Layer 2: byline + buttons, just below the center where the name sits */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 z-20 flex flex-col items-center px-5 text-center sm:px-8"
        style={{ marginTop: bylineOffset }}
      >
        <p className="max-w-[22rem] text-balance text-base leading-relaxed text-violet-100/80 sm:max-w-xl sm:text-lg md:max-w-2xl md:text-xl">
          Curious by nature. Developer by craft. Still in my origin story.
        </p>

        <div className="pointer-events-auto mt-8 flex w-full max-w-sm flex-col items-stretch gap-3 sm:mt-10 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-4">
          <a
            href="#projects"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 via-violet-500 to-fuchsia-500 px-7 py-3 text-sm font-semibold text-white shadow-[0_8px_30px_-6px_rgba(139,92,246,0.8)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_-6px_rgba(167,139,250,0.95)] active:translate-y-0"
          >
            View my work
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>

          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-7 py-3 text-sm font-semibold text-white backdrop-blur-md transition duration-300 hover:border-white/40 hover:bg-white/20"
          >
            Contact me
          </a>
        </div>
      </div>

      {/* Background switcher: bottom right */}
      <div className="absolute bottom-5 right-5 z-30 flex items-center gap-2.5 sm:bottom-8 sm:right-8">
        {backgrounds.map((b, i) => (
          <button
            key={b.id}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Switch background: ${b.label}`}
            aria-pressed={i === active}
            title={b.label}
            className={`h-3.5 w-3.5 rounded-full border transition-all duration-300 ${
              i === active
                ? "scale-125 border-violet-200 bg-violet-300 shadow-[0_0_10px_2px_rgba(167,139,250,0.7)]"
                : "border-violet-300/70 bg-black/40 hover:bg-violet-300/50"
            }`}
          />
        ))}
      </div>

      {/* Section end line: glowing gradient with a center node */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-violet-500/20 to-transparent blur-md" />
      </div>
    </section>
  )
}

export default Hero