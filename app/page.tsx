import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const featuredProjects = [
  {
    id: "01",
    title: "Collective Housing in Itabashi",
    year: "2024",
    category: "Housing",
    image: "/images/project-01.jpg",
    href: "/projects",
  },
  {
    id: "02",
    title: "Community Center, Musashino",
    year: "2023",
    category: "Public Architecture",
    image: "/images/project-02.jpg",
    href: "/projects",
  },
  {
    id: "03",
    title: "Tokyo Urban Fabric Study",
    year: "2023",
    category: "Urban Research",
    image: "/images/project-03.jpg",
    href: "/research",
  },
]

const researchThemes = [
  {
    index: "I",
    title: "Urban Morphology",
    description:
      "Analysis of spatial patterns in Japanese metropolitan areas — how city form evolves in response to density, infrastructure, and social change.",
  },
  {
    index: "II",
    title: "Collective Housing",
    description:
      "Investigation into modes of shared living, from post-war danchi to contemporary co-housing models that respond to demographic shifts.",
  },
  {
    index: "III",
    title: "Architectural Typology",
    description:
      "Comparative studies of building types across climates, cultures, and periods to understand the deep grammar of architecture.",
  },
  {
    index: "IV",
    title: "Design Practice & Research",
    description:
      "Integrating academic inquiry with built work — exploring how the laboratory and the studio inform and transform each other.",
  },
]

const latestNews = [
  {
    date: "2025 / 05",
    title: "Paper published in Journal of Architecture and Urbanism",
    tag: "Publication",
  },
  {
    date: "2025 / 03",
    title: "First Prize, Japan Architectural Design Competition 2025",
    tag: "Award",
  },
  {
    date: "2025 / 01",
    title: "Lab open day — Spring semester exhibition",
    tag: "Event",
  },
  {
    date: "2024 / 12",
    title: "Invited lecture at University of Tokyo, Graduate School",
    tag: "Lecture",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      {/* Hero */}
      <section className="pt-14">
        <div className="relative w-full h-[70vh] md:h-[80vh] overflow-hidden">
          <Image
            src="/images/hero.jpg"
            alt="Shimohigoshi Laboratory building, Hosei University"
            fill
            className="object-cover grayscale"
            priority
          />
          <div className="absolute inset-0 bg-foreground/20" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 lg:p-20">
            <p className="text-[10px] tracking-[0.25em] uppercase text-primary-foreground/70 mb-4">
              Hosei University &mdash; Department of Architecture
            </p>
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-primary-foreground leading-tight text-balance">
              Shimohigoshi<br />Laboratory
            </h1>
          </div>
        </div>
      </section>

      {/* Concept statement */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-3">
            <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground pt-1">
              Statement
            </p>
          </div>
          <div className="md:col-span-7">
            <p className="font-serif text-2xl md:text-3xl text-foreground leading-relaxed text-pretty">
              We investigate the relationship between architecture, city, and
              everyday life — through research, drawing, building, and
              critical reflection on the spaces we inhabit.
            </p>
            <p className="mt-6 text-sm text-muted-foreground leading-relaxed max-w-xl">
              The laboratory brings together graduate and undergraduate students
              in sustained inquiry into housing, urban form, and architectural
              typology. We work across scales — from the detail to the territory —
              and across methods, combining design studio practice with academic
              research.
            </p>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="border-t border-border" />
      </div>

      {/* Featured Projects */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 md:py-28">
        <div className="flex items-baseline justify-between mb-12">
          <h2 className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
            Featured Projects
          </h2>
          <Link
            href="/projects"
            className="text-[10px] tracking-[0.18em] uppercase text-accent hover:text-foreground transition-colors"
          >
            View all &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <Link key={project.id} href={project.href} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden bg-secondary mb-4">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] tracking-[0.16em] uppercase text-muted-foreground mb-1">
                    {project.category} &middot; {project.year}
                  </p>
                  <h3 className="font-serif text-lg text-foreground leading-snug text-balance">
                    {project.title}
                  </h3>
                </div>
                <span className="text-[10px] tracking-widest text-muted-foreground mt-1 shrink-0">
                  {project.id}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="border-t border-border" />
      </div>

      {/* Research Themes */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 md:py-28">
        <div className="flex items-baseline justify-between mb-12">
          <h2 className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
            Research Themes
          </h2>
          <Link
            href="/research"
            className="text-[10px] tracking-[0.18em] uppercase text-accent hover:text-foreground transition-colors"
          >
            View research &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {researchThemes.map((theme, i) => (
            <div
              key={theme.index}
              className={`p-8 border-border ${
                i % 2 === 0 ? "md:border-r" : ""
              } ${i < 2 ? "border-b" : ""} ${i >= 2 ? "" : ""}`}
            >
              <span className="font-serif text-xs text-muted-foreground tracking-widest">
                {theme.index}
              </span>
              <h3 className="font-serif text-xl text-foreground mt-2 mb-3">
                {theme.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {theme.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="border-t border-border" />
      </div>

      {/* Latest News */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 md:py-28">
        <div className="flex items-baseline justify-between mb-12">
          <h2 className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
            Latest News
          </h2>
          <Link
            href="/news"
            className="text-[10px] tracking-[0.18em] uppercase text-accent hover:text-foreground transition-colors"
          >
            All news &rarr;
          </Link>
        </div>

        <div className="flex flex-col">
          {latestNews.map((item, i) => (
            <Link
              key={i}
              href="/news"
              className="group grid grid-cols-12 gap-4 items-baseline py-5 border-t border-border last:border-b hover:bg-secondary/50 transition-colors px-2 -mx-2"
            >
              <span className="col-span-12 md:col-span-2 text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
                {item.date}
              </span>
              <span className="col-span-12 md:col-span-8 font-serif text-base text-foreground leading-snug">
                {item.title}
              </span>
              <span className="col-span-12 md:col-span-2 text-right text-[10px] tracking-[0.14em] uppercase text-accent">
                {item.tag}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
