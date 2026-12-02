"use client"

import { useEffect, useState } from "react"
import Lanyard from "./ui/lanyard"
import MagicBento from "./ui/magicbento"
import StackIcon from "tech-stack-icons"

/**
 * Draws the front image onto a canvas with the name underneath it,
 * and returns a data URL to pass to the Lanyard as the card face.
 */
const useCardFront = (src: string, name: string) => {
  const [url, setUrl] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    const img = new window.Image()

    img.onload = async () => {
      // Card face size and layout. Adjust to match your card's ratio.
      const W = 1024
      const H = 1434
      const PAD = 48
      const NAME_AREA = 190

      const family =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--font-display")
          .trim() || "system-ui"
      const font = (px: number) => `700 ${px}px ${family}, system-ui, sans-serif`

      try {
        await document.fonts.load(font(96))
        await document.fonts.ready
      } catch {}

      const canvas = document.createElement("canvas")
      canvas.width = W
      canvas.height = H
      const ctx = canvas.getContext("2d")
      if (!ctx) {
        if (!cancelled) setUrl(src)
        return
      }

      // White card
      ctx.fillStyle = "#ffffff"
      ctx.fillRect(0, 0, W, H)

      // Photo: cover-fit inside a rounded rectangle
      const bx = PAD
      const by = PAD
      const bw = W - PAD * 2
      const bh = H - PAD * 2 - NAME_AREA
      const scale = Math.max(bw / img.width, bh / img.height)
      const dw = img.width * scale
      const dh = img.height * scale

      ctx.save()
      ctx.beginPath()
      ctx.roundRect(bx, by, bw, bh, 36)
      ctx.clip()
      ctx.drawImage(img, bx + (bw - dw) / 2, by + (bh - dh) / 2, dw, dh)
      ctx.restore()

      // Name under the photo, shrunk if it's too wide
      let size = 110
      ctx.font = font(size)
      while (ctx.measureText(name).width > bw && size > 40) {
        size -= 4
        ctx.font = font(size)
      }
      ctx.fillStyle = "#111111"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.fillText(name, W / 2, by + bh + NAME_AREA / 2 + 6)

      if (!cancelled) setUrl(canvas.toDataURL("image/png"))
    }

    img.onerror = () => {
      if (!cancelled) setUrl(src) // fall back to the plain image
    }
    img.src = src

    return () => {
      cancelled = true
    }
  }, [src, name])

  return url
}

// Grid lines are hidden across the 72rem content column (max-w-6xl)
// and fade in toward the left and right edges of the screen.
const gridMask =
  "linear-gradient(to right, black 0%, transparent calc(50% - 36rem - 1px), transparent calc(50% + 36rem + 1px), black 100%)"

const About = () => {
  const frontImage = useCardFront("/front.png", "Viraj Bhatia")

  return (
    <section
      id="about"
      className="relative w-full overflow-hidden border-b border-violet-400/15 bg-black py-20 sm:py-28"
    >
      {/* Grid: only in the side margins, never behind the lanyard box or text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: gridMask,
          WebkitMaskImage: gridMask,
        }}
      />

      {/* Soft violet glow behind the content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[420px] w-[720px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 px-5 sm:px-10 md:grid-cols-2 md:gap-14">
        {/* Enclosed box: overflow-hidden keeps the lanyard inside it */}
        <div className="relative h-[460px] w-full overflow-hidden rounded-3xl border border-violet-400/20 bg-gradient-to-b from-[#0d0620] to-black shadow-[0_0_60px_-25px_rgba(139,92,246,0.55)] md:h-[600px]">
          {frontImage && (
            <Lanyard
              frontImage={frontImage}
              backImage="/back.png"
              strapImage="/band.png"
              imageFit="contain"
              cardColor="#ffffff"
              orientation="portrait"
              finish="glossy"
              cornerRadius={0.3}
              size={0.6}
              anchor="center"
              strapLength={0.4}
              strapColor="#111111"
              strapWidth={0.65}
              metal="silver"
              gravity={1}
              damping={0.5}
              elasticity={0.5}
              breeze={0.5}
              interactive
              intro
            />
          )}

          {/* Hint below the lanyard */}
          <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex items-center justify-center gap-2 text-xs tracking-widest text-violet-200/70 sm:bottom-5 sm:text-sm">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 motion-safe:animate-bounce"
              aria-hidden="true"
            >
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
            <span className="uppercase">Try dragging</span>
          </div>
        </div>

        {/* Text on the right */}
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-violet-400">
            About me
          </p>
          <h2 className="mt-3 text-4xl font-bold leading-tight text-white sm:text-5xl">
            Developer who cares about the details.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-violet-100/70 sm:text-lg">
            I&apos;m{" "}
            <strong className="font-bold text-white">Viraj Bhatia</strong>, a
            full-stack developer who likes working where code, design, and
            security come together. I&apos;m a Computer Science graduate who
            mainly builds with the MERN stack, and I&apos;ve built web and
            React Native apps along the way.
          </p>
          <p className="mt-4 text-base leading-relaxed text-violet-100/70 sm:text-lg">
            I enjoy solving problems, exploring new technologies, and turning
            ideas into functional products. I&apos;m currently looking for an
            entry-level software engineering opportunity where I can contribute
            to real-world projects, learn from experienced developers, and grow
            as an engineer.
          </p>
        </div>
      </div>

      {/* Bento grid */}
      <div className="relative z-10 mx-auto mt-14 w-full max-w-6xl px-5 sm:mt-20 sm:px-10">
        <MagicBento
          items={[
            {
              label: "01 / TECH STACK",
              colSpan: 2,
              content: (
                <div className="relative flex h-full flex-col justify-between">
                  <div aria-hidden="true" className="pointer-events-none absolute -inset-5 rounded-[20px] bg-gradient-to-br from-violet-500/15 via-violet-500/5 to-transparent" />
                  <p className="relative z-10 font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.18em] text-violet-300">
                    01 / TECH STACK
                  </p>
                  <div className="relative z-10 flex flex-1 flex-col justify-end gap-3">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold leading-tight tracking-[-0.02em] text-white sm:text-2xl">
                    My everyday toolkit.
                  </h3>
                  <div className="mt-4 grid grid-cols-4 gap-x-3 gap-y-3 sm:grid-cols-8">
                    <div className="flex flex-col items-center gap-2 text-center">
                      <span className="block h-9 w-9"><StackIcon name="js" /></span>
                      <span className="font-[family-name:var(--font-body)] text-[11px] font-medium leading-tight text-violet-100/80">JavaScript</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 text-center">
                      <span className="block h-9 w-9"><StackIcon name="react" /></span>
                      <span className="font-[family-name:var(--font-body)] text-[11px] font-medium leading-tight text-violet-100/80">React</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 text-center">
                      <span className="block h-9 w-9"><StackIcon name="nodejs" /></span>
                      <span className="font-[family-name:var(--font-body)] text-[11px] font-medium leading-tight text-violet-100/80">Node.js</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 text-center">
                      <span className="block h-9 w-9"><StackIcon name="expressjs" variant="dark" /></span>
                      <span className="font-[family-name:var(--font-body)] text-[11px] font-medium leading-tight text-violet-100/80">Express</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 text-center">
                      <span className="block h-9 w-9"><StackIcon name="mongodb" /></span>
                      <span className="font-[family-name:var(--font-body)] text-[11px] font-medium leading-tight text-violet-100/80">MongoDB</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 text-center">
                      <span className="block h-9 w-9"><StackIcon name="reactnative" /></span>
                      <span className="font-[family-name:var(--font-body)] text-[11px] font-medium leading-tight text-violet-100/80">React Native</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 text-center">
                      <span className="block h-9 w-9"><StackIcon name="git" /></span>
                      <span className="font-[family-name:var(--font-body)] text-[11px] font-medium leading-tight text-violet-100/80">Git</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 text-center">
                      <span className="block h-9 w-9"><StackIcon name="python" /></span>
                      <span className="font-[family-name:var(--font-body)] text-[11px] font-medium leading-tight text-violet-100/80">Python</span>
                    </div>
                  </div>
                </div>
                  </div>
                </div>
              ),
            },
            {
              label: "02 / EDUCATION",
              content: (
                <div className="relative flex h-full flex-col justify-between">
                  <div aria-hidden="true" className="pointer-events-none absolute -inset-5 rounded-[20px] bg-gradient-to-br from-violet-500/15 via-violet-500/5 to-transparent" />
                  <p className="relative z-10 font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.18em] text-violet-300">
                    02 / EDUCATION
                  </p>
                  <div className="relative z-10 flex flex-1 flex-col justify-end gap-3">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold leading-tight tracking-[-0.02em] text-white sm:text-2xl">
                    B.S. Computer Science
                  </h3>
                  <p className="font-[family-name:var(--font-body)] mt-1.5 text-sm leading-snug text-violet-100/75 sm:text-[15px]">
                    Ahmedabad University
                  </p>
                </div>
                <p className="font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-wider text-violet-300/80">
                  Class of 2026
                </p>
                  </div>
                </div>
              ),
            },
            {
              label: "03 / LOCATION",
              content: (
                <div className="relative flex h-full flex-col justify-between">
                  <div aria-hidden="true" className="pointer-events-none absolute -inset-5 rounded-[20px] bg-gradient-to-br from-violet-500/15 via-violet-500/5 to-transparent" />
                  <p className="relative z-10 font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.18em] text-violet-300">
                    03 / LOCATION
                  </p>
                  <div className="relative z-10 flex flex-1 flex-col justify-end gap-3">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold leading-tight tracking-[-0.02em] text-white sm:text-2xl">
                    Ahmedabad
                  </h3>
                  <p className="font-[family-name:var(--font-body)] mt-1.5 text-sm leading-snug text-violet-100/75 sm:text-[15px]">
                    Gujarat, India
                  </p>
                </div>
                <p className="font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-wider text-violet-300/80">
                  Open to opportunities
                </p>
                  </div>
                </div>
              ),
            },
            {
              label: "04 / CURRENTLY",
              content: (
                <div className="relative flex h-full flex-col justify-between">
                  <div aria-hidden="true" className="pointer-events-none absolute -inset-5 rounded-[20px] bg-gradient-to-br from-violet-500/15 via-violet-500/5 to-transparent" />
                  <p className="relative z-10 font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.18em] text-violet-300">
                    04 / CURRENTLY
                  </p>
                  <div className="relative z-10 flex flex-1 flex-col justify-end gap-3">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold leading-tight tracking-[-0.02em] text-white sm:text-2xl">
                    Building &amp; learning
                  </h3>
                  <p className="font-[family-name:var(--font-body)] mt-1.5 text-sm leading-snug text-violet-100/75 sm:text-[15px]">
                    Sharpening my development and problem-solving skills.
                  </p>
                </div>
                  </div>
                </div>
              ),
            },
            {
              label: "05 / OPEN TO",
              content: (
                <div className="relative flex h-full flex-col justify-between">
                  <div aria-hidden="true" className="pointer-events-none absolute -inset-5 rounded-[20px] bg-gradient-to-br from-violet-500/15 via-violet-500/5 to-transparent" />
                  <p className="relative z-10 font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.18em] text-violet-300">
                    05 / OPEN TO
                  </p>
                  <div className="relative z-10 flex flex-1 flex-col justify-end gap-3">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold leading-tight tracking-[-0.02em] text-white sm:text-2xl">
                    New opportunities
                  </h3>
                  <p className="font-[family-name:var(--font-body)] mt-1.5 text-sm leading-snug text-violet-100/75 sm:text-[15px]">
                    Entry-level Software Engineer &amp; Developer roles.
                  </p>
                </div>
                  </div>
                </div>
              ),
            },
            {
              label: "06 / BEYOND THE CODE",
              colSpan: 2,
              content: (
                <div className="relative flex h-full flex-col justify-between">
                  <div aria-hidden="true" className="pointer-events-none absolute -inset-5 rounded-[20px] bg-gradient-to-br from-violet-500/15 via-violet-500/5 to-transparent" />
                  <p className="relative z-10 font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.18em] text-violet-300">
                    06 / BEYOND THE CODE
                  </p>
                  <div className="relative z-10 flex flex-1 flex-col justify-end gap-3">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold leading-tight tracking-[-0.02em] text-white sm:text-2xl">
                    Curious outside the terminal, too.
                  </h3>
                  <p className="font-[family-name:var(--font-body)] mt-1.5 text-sm leading-snug text-violet-100/75 sm:text-[15px]">
                    Technology, films, road trips, exploring new places, and figuring out how things work.
                  </p>
                </div>
                  </div>
                </div>
              ),
            },
          ]}
          columns={4}
          rowHeight={200}
          gap={12}
          radius={20}
          enableBorderGlow
          enableSpotlight
          spotlightRadius={420}
          clickEffect
          enableStars={true}
          particleCount={24}
          enableTilt={true}
          enableMagnetism={true}
          textAutoHide
          intro
        />
      </div>

      {/* Section end: faint glowing line */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-px bg-gradient-to-r from-transparent via-violet-400/40 to-transparent" />
    </section>
  )
}

export default About