"use client"

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react"
import { createPortal } from "react-dom"
import StackIcon from "tech-stack-icons"
import LaserFlow from "./ui/LaserFlow"

type Tech = {
  label: string
  /** tech-stack-icons name. Leave out if the package has no icon for it. */
  icon?: string
  /** Use the "dark" variant for logos that are black on a dark background. */
  dark?: boolean
}

type Project = {
  title: string
  byline: string
  description: string
  stack: Tech[]
  github: string
  live?: string
  /** Screenshot path in /public. Falls back to a placeholder if the file is missing. */
  image: string
}

const projects: Project[] = [
  {
    title: "Nestora",
    byline: "Real estate, simplified.",
    description:
      "A full-stack real estate platform built for the Indian market, with property listings, advanced search, and detailed property pages. Includes user authentication, property reviews, image galleries, and an admin dashboard for listing and review moderation.",
    stack: [
      { label: "React", icon: "react" },
      { label: "Node.js", icon: "nodejs" },
      { label: "Express.js", icon: "expressjs", dark: true },
      { label: "MongoDB", icon: "mongodb" },
      { label: "Redux", icon: "redux" },
      { label: "Firebase", icon: "firebase" },
    ],
    github: "https://github.com/V1R3J/MERN-Estate",
    image: "/nestora.png",
    live: "https://mern-estate-37h8.onrender.com/",
  },
  {
    title: "SportPulse",
    byline: "Every second counts. Every update matters.",
    description:
      "A real-time sports commentary backend that delivers live match updates over WebSockets and REST APIs. Features match management, live commentary subscriptions, connection monitoring, input validation, and rate limiting.",
    stack: [
      { label: "Node.js", icon: "nodejs" },
      { label: "Express.js", icon: "expressjs", dark: true },
      { label: "WebSockets" },
      { label: "PostgreSQL", icon: "postgresql" },
      { label: "Drizzle ORM", icon: "drizzle", dark: true },
    ],
    github: "https://github.com/V1R3J/SportPulse-Websockets",
    image: "/sportpulse.png",
  },
  {
    title: "Skyflow",
    byline: "Your files. Your space. Your control.",
    description:
      "A cloud-based file management system for securely uploading, downloading, organizing, and managing files in folders. Features file sharing through links, role-based access control, file versioning, and cloud storage integration.",
    stack: [
      { label: "Next.js", icon: "nextjs2", dark: true },
      { label: "React", icon: "react" },
      { label: "Node.js", icon: "nodejs" },
      { label: "Express.js", icon: "expressjs", dark: true },
      { label: "MongoDB", icon: "mongodb" },
      { label: "JWT" },
    ],
    github: "https://github.com/V1R3J/SkyFlow",
    image: "/skyflow.png",
  },
  {
    title: "Beyond the Browser",
    byline: "A different way to explore my world.",
    description:
      "An experimental 2D portfolio that reimagines the traditional developer website as an interactive, explorable experience. Presents personal information and portfolio content in a more visual, unconventional way.",
    stack: [
      { label: "JavaScript", icon: "js" },
      { label: "Vite", icon: "vitejs" },
    ],
    github: "https://github.com/V1R3J/2d-portfolio",
    image: "/beyond-the-browser.png",
    live: "https://v1r3j.github.io/2d-portfolio/",
  },
]

const ArrowUpRight = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)

const GithubMark = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.96 10.96 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
)

const glyphs: Record<string, ReactNode> = {
  WebSockets: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-violet-300" aria-hidden="true">
      <path d="M4 8h14m-4-4 4 4-4 4M20 16H6m4-4-4 4 4 4" />
    </svg>
  ),
  JWT: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-violet-300" aria-hidden="true">
      <path d="M12 3 4 6v6c0 4.5 3.2 7.8 8 9 4.8-1.2 8-4.5 8-9V6l-8-3Zm-1 9.5 1.5 1.5 3-3.5" />
    </svg>
  ),
}

const TechChip = ({ tech, tabbable }: { tech: Tech; tabbable: boolean }) => (
  <li className="group/tip relative">
    <span
      tabIndex={tabbable ? 0 : -1}
      aria-label={tech.label}
      className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/15 bg-violet-500/[0.06] transition-colors hover:border-violet-400/50 focus-visible:border-violet-400/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-300"
    >
      {tech.icon ? (
        <span className="block h-6 w-6">
          <StackIcon name={tech.icon} variant={tech.dark ? "dark" : undefined} />
        </span>
      ) : (
        glyphs[tech.label]
      )}
    </span>
    {/* Hover / focus label */}
    <span
      role="tooltip"
      className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-violet-400/30 bg-[#140a2b] px-2 py-1 font-[family-name:var(--font-body)] text-[11px] font-medium text-violet-100 opacity-0 transition-opacity duration-150 group-hover/tip:opacity-100 group-focus-within/tip:opacity-100"
    >
      {tech.label}
    </span>
  </li>
)

const Screenshot = ({ src, title, tabbable }: { src: string; title: string; tabbable: boolean }) => {
  const [failed, setFailed] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  if (failed) {
    return (
      <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border border-violet-400/15 bg-violet-500/[0.04] text-violet-200/40">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="9" cy="10" r="1.5" />
          <path d="m21 16-5-5-8 8" />
        </svg>
        <span className="font-[family-name:var(--font-body)] text-xs">Screenshot coming soon</span>
      </div>
    )
  }

  return (
    <>
      <button
        type="button"
        tabIndex={tabbable ? 0 : -1}
        onClick={() => setOpen(true)}
        aria-label={`Enlarge ${title} screenshot`}
        className="group/shot relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-2xl border border-violet-400/15 bg-violet-500/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={`${title} screenshot`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/shot:scale-[1.03]"
        />
        <span className="pointer-events-none absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-violet-400/30 bg-black/60 text-violet-100 opacity-0 backdrop-blur transition-opacity duration-200 group-hover/shot:opacity-100 group-focus-visible/shot:opacity-100">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
          </svg>
        </span>
      </button>

      {/* Portal: a transformed (tilting) card would otherwise trap position:fixed */}
      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} screenshot`}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-violet-400/30 bg-black/60 text-violet-100 transition-colors hover:border-violet-400/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-300 sm:right-6 sm:top-6"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-5 w-5" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={`${title} screenshot, enlarged`}
              className="max-h-[70vh] w-full max-w-3xl rounded-xl border border-violet-400/25 object-contain shadow-[0_0_80px_-20px_rgba(139,92,246,0.6)]"
            />
          </div>,
          document.body
        )}
    </>
  )
}

const linkBase =
  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"

const borderGlow: CSSProperties = {
  padding: 1,
  background:
    "radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(167,139,250,0.95), transparent 65%)",
  WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
  WebkitMaskComposite: "xor",
  maskComposite: "exclude",
}

const spotlight: CSSProperties = {
  background:
    "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(139,92,246,0.14), transparent 70%)",
}

/** Rectangle with two chamfered (cut) corners: top-left and bottom-right. */
const chamfer = (px: number): CSSProperties => ({
  clipPath: `polygon(${px}px 0, 100% 0, 100% calc(100% - ${px}px), calc(100% - ${px}px) 100%, 0 100%, 0 ${px}px)`,
})

const MAX_TILT = 5 // degrees

const ProjectCard = ({ project }: { project: Project }) => {
  const ref = useRef<HTMLElement>(null)

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current
    // Mouse only; ignore touch and events bubbling up from the lightbox portal
    if (!el || e.pointerType !== "mouse" || !el.contains(e.target as Node)) return
    const r = el.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    el.style.setProperty("--mx", `${x}px`)
    el.style.setProperty("--my", `${y}px`)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const rx = (0.5 - y / r.height) * MAX_TILT * 2
    const ry = (x / r.width - 0.5) * MAX_TILT * 2
    el.style.transition = "transform 120ms ease-out"
    el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`
  }

  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.transition = "transform 450ms cubic-bezier(.2,.8,.2,1)"
    el.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)"
  }

  return (
    // Fully opaque surface so the laser flash never washes out the content
    <article
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="group relative isolate flex h-full flex-col rounded-3xl border border-violet-400/25 bg-[#08040f] p-6 will-change-transform sm:p-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-3xl bg-gradient-to-b from-violet-950/50 to-transparent"
      />
      {/* Cursor-following spotlight */}
      <div
        aria-hidden="true"
        style={spotlight}
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {/* Cursor-following border highlight */}
      <div
        aria-hidden="true"
        style={borderGlow}
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative z-10 flex flex-1 flex-col">
        <div className="mb-6">
          <Screenshot src={project.image} title={project.title} tabbable />
        </div>

        <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold leading-tight tracking-[-0.02em] text-white sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-1.5 font-[family-name:var(--font-body)] text-sm font-medium text-violet-300 sm:text-base">
          {project.byline}
        </p>

        <p className="mt-5 flex-1 font-[family-name:var(--font-body)] text-sm leading-relaxed text-violet-100/80 sm:text-[15px]">
          {project.description}
        </p>

        <ul className="mt-6 flex flex-wrap gap-2.5" aria-label={`${project.title} tech stack`}>
          {project.stack.map((tech) => (
            <TechChip key={tech.label} tech={tech} tabbable />
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-violet-400/15 pt-6">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkBase} bg-violet-500 text-white hover:bg-violet-400`}
            >
              Live demo
              <ArrowUpRight />
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`${linkBase} border border-violet-400/25 text-violet-100/85 hover:border-violet-400/60 hover:text-white`}
          >
            <GithubMark />
            Source code
          </a>
        </div>
      </div>
    </article>
  )
}

const Replay = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
    <path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5" />
  </svg>
)

const textShield = { textShadow: "0 2px 20px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.8)" } as CSSProperties

const CUT = 24

/** Glass panel with chamfered corners and a gradient hairline edge. */
const NextCommit = () => (
  <div
    style={{
      ...chamfer(CUT),
      background:
        "linear-gradient(135deg, rgba(196,181,253,0.85), rgba(139,92,246,0.12) 35%, rgba(139,92,246,0.12) 65%, rgba(196,181,253,0.6))",
      padding: 1,
    }}
    className="mx-auto mt-16 max-w-4xl"
  >
    <div
      style={chamfer(CUT)}
      className="relative isolate overflow-hidden bg-[#0a0517]/90 p-7 backdrop-blur-xl sm:p-10"
    >
      {/* Glass sheen + corner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(115deg, transparent 28%, rgba(255,255,255,0.07) 42%, transparent 56%), radial-gradient(500px circle at 100% 0%, rgba(139,92,246,0.22), transparent 60%), radial-gradient(360px circle at 0% 100%, rgba(139,92,246,0.12), transparent 60%)",
        }}
      />

      <div className="grid items-center gap-8 md:grid-cols-[1.1fr_1fr] md:gap-10">
        <div className="flex flex-col items-start">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-3 py-1.5 text-xs font-medium text-violet-200">
            In progress
          </span>
          <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-bold leading-tight tracking-[-0.02em] text-white sm:text-3xl">
            The next commit is already in progress.
          </h3>
          <p className="mt-3 max-w-md font-[family-name:var(--font-body)] text-sm leading-relaxed text-violet-100/70 sm:text-base">
            More projects are on the way. Follow along on GitHub to see what I build next.
          </p>
          <a
            href="https://github.com/V1R3J"
            target="_blank"
            rel="noopener noreferrer"
            className={`${linkBase} mt-7 bg-violet-500 text-white hover:bg-violet-400`}
          >
            <GithubMark />
            Follow on GitHub
          </a>
        </div>

        {/* Faux terminal */}
        <div
          style={{
            ...chamfer(14),
            background:
              "linear-gradient(135deg, rgba(196,181,253,0.4), rgba(139,92,246,0.08) 50%, rgba(196,181,253,0.25))",
            padding: 1,
          }}
          aria-hidden="true"
        >
          <div
            style={chamfer(14)}
            className="bg-black/70 p-5 font-[family-name:var(--font-mono)] text-[12px] leading-relaxed text-violet-100/80 sm:text-[13px]"
          >
            <p className="text-violet-300/70">~/next-project</p>
            <p className="mt-2">
              <span className="text-violet-400">$</span> git checkout -b something-new
            </p>
            <p>
              <span className="text-violet-400">$</span> git add .
            </p>
            <p>
              <span className="text-violet-400">$</span> git commit -m &quot;coming soon&quot;
            </p>
            <p className="mt-1">
              <span className="text-violet-400">$</span>{" "}
              <span className="inline-block h-[1.05em] w-[0.55em] translate-y-[3px] bg-violet-300 motion-safe:animate-pulse" />
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
)

const Projects = () => {
  const surfaceRef = useRef<HTMLDivElement>(null)
  const [laserKey, setLaserKey] = useState(0)

  return (
    <section
      id="projects"
      className="relative w-full overflow-hidden border-b border-violet-400/15 bg-black py-20 sm:py-28"
    >
      {/* LaserFlow background: the beam falls from the top and lands on the cards grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <LaserFlow
          key={laserKey}
          surfaceRef={surfaceRef}
          beamPosition={0.9}
          color="#8b5cf6"
          intensity={1.8}
          flare={1.5}
          spread={1.5}
          spill={1}
          fog={0.2}
          dust={1.6}
          beamWidth={1.5}
          streaks={1.5}
          dots={1}
          pulse={1.5}
          speed={1.5}
          seed={3}
          mouseInteraction
          intro
        />
      </div>

      {/* Replay the laser intro */}
      <button
        type="button"
        onClick={() => setLaserKey((k) => k + 1)}
        aria-label="Replay laser animation"
        className="absolute right-4 top-4 z-20 inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-black/60 px-3.5 py-2 text-xs font-medium text-violet-100/85 backdrop-blur transition-colors hover:border-violet-400/60 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 sm:right-8 sm:top-6 sm:text-sm"
      >
        <Replay />
        <span className="hidden sm:inline">Replay laser</span>
      </button>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-10">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-violet-400" style={textShield}>
          Projects
        </p>
        <h2 className="mt-3 max-w-lg text-4xl font-bold leading-tight text-white sm:text-5xl" style={textShield}>
          Things I&apos;ve built and shipped.
        </h2>
        <p className="mt-5 max-w-md text-base leading-relaxed text-violet-100/80 sm:text-lg" style={textShield}>
          A mix of full-stack apps, real-time backends, and experiments. Each one is on GitHub.
        </p>

        <div ref={surfaceRef} className="mt-16 grid grid-cols-1 gap-5 bg-black md:grid-cols-2 md:gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <NextCommit />
      </div>

      {/* Section end: faint glowing line */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-px bg-gradient-to-r from-transparent via-violet-400/40 to-transparent" />
    </section>
  )
}

export default Projects