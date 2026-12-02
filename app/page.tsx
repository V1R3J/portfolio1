import About from "@/components/About";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import GooeyNav from "@/components/ui/gooeynav";

const items = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#projects" },
  { label: "Projects", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <main className="relative w-full overflow-x-hidden bg-black">
      {/* Nav: fixed to the top and centered, so it's visible everywhere on the page */}
      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center bg-transparent">
        <div className="pointer-events-auto bg-transparent">
          <GooeyNav items={items} />
        </div>
      </header>
      {/* Hero */}
      <div id="home">
        <Hero />
      </div>
      <div id="about">
        <About />
      </div>
      <div id="projects">
        <Projects />
      </div>
      <div id="contact">
        <Contact />
      </div>
    </main>
  );
}