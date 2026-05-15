import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const projects = [
  {
    id: "01",
    title: "Collective Housing in Itabashi",
    year: "2024",
    category: "Housing",
    location: "Itabashi, Tokyo",
    collaborators: "Shimohigoshi K., Tanaka R., Mori S.",
    description:
      "A study in shared living for a mixed-age community in Tokyo's northwestern wards. The project proposes a series of small dwellings organised around shared gardens and communal thresholds, exploring the boundary between private and collective life.",
    image: "/images/project-01.jpg",
  },
  {
    id: "02",
    title: "Community Center, Musashino",
    year: "2023",
    category: "Public Architecture",
    location: "Musashino, Tokyo",
    collaborators: "Shimohigoshi K., Ito Y.",
    description:
      "A public gathering space for a residential neighbourhood, organised around a central courtyard. The programme integrates a library, workshop rooms, and a café, woven together by a single continuous circulation path under a folded concrete roof.",
    image: "/images/project-02.jpg",
  },
  {
    id: "03",
    title: "Tokyo Urban Fabric Study",
    year: "2023",
    category: "Urban Research",
    location: "Chiyoda, Shinjuku, Taito, Tokyo",
    collaborators: "Shimohigoshi K., Nakamura H., Suzuki A.",
    description:
      "A research-led mapping project tracing the micro-structure of three central Tokyo districts. The work produces a comparative atlas of block patterns, street networks, and dwelling types, revealing the layered logic of the city's organic growth.",
    image: "/images/project-03.jpg",
  },
]

const categories = ["All", "Housing", "Public Architecture", "Urban Research", "Installation"]

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      {/* Page header */}
      <div className="pt-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-3">
              <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                Projects
              </p>
            </div>
            <div className="md:col-span-7">
              <h1 className="font-serif text-4xl md:text-5xl text-foreground leading-tight text-balance">
                Project Archive
              </h1>
              <p className="mt-6 text-sm text-muted-foreground leading-relaxed max-w-xl">
                A record of design and research projects produced by the laboratory —
                spanning housing, public architecture, urban studies, and installation.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Category filter */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-16">
        <div className="flex flex-wrap gap-3 border-t border-border pt-6">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`text-[10px] tracking-[0.14em] uppercase px-3 py-1.5 border transition-colors ${
                cat === "All"
                  ? "border-foreground text-foreground bg-foreground text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Project list */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-20 md:pb-28">
        <div className="flex flex-col gap-24">
          {projects.map((project, i) => (
            <article key={project.id}>
              <div
                className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start ${
                  i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>

                {/* Info */}
                <div className="flex flex-col justify-center">
                  <div className="flex items-baseline justify-between mb-6">
                    <span className="text-[10px] tracking-widest text-muted-foreground">
                      {project.id}
                    </span>
                    <span className="text-[10px] tracking-[0.14em] uppercase text-accent">
                      {project.category}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl md:text-3xl text-foreground leading-snug mb-4 text-balance">
                    {project.title}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {project.description}
                  </p>
                  <div className="border-t border-border pt-4 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[10px] tracking-[0.14em] uppercase text-muted-foreground mb-1">
                        Year
                      </p>
                      <p className="text-xs text-foreground">{project.year}</p>
                    </div>
                    <div>
                      <p className="text-[10px] tracking-[0.14em] uppercase text-muted-foreground mb-1">
                        Location
                      </p>
                      <p className="text-xs text-foreground">{project.location}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-[10px] tracking-[0.14em] uppercase text-muted-foreground mb-1">
                        Team
                      </p>
                      <p className="text-xs text-foreground">{project.collaborators}</p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
