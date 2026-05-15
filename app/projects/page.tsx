import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { projects } from "@/app/data/projects"

const categories = ["All", "Research Project", "Self Build", "Wood Structure", "Reconstruction", "Exhibition", "Competition"]

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-transparent text-foreground">
      <Navigation />

      <div className="pt-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-3">
              <p className="font-display text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                Projects
              </p>
            </div>
            <div className="md:col-span-7">
              <h1 className="font-display text-[22px] md:text-[42px] lg:text-[54px] text-foreground leading-[1.45] text-balance">
                Project Archive
              </h1>
              <p className="font-jp mt-6 text-sm text-muted-foreground leading-relaxed max-w-xl">
                下吹越研究室が手がけた建築プロジェクト、コンペティション、リサーチプロジェクトのアーカイブです。
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-16">
        <div className="flex flex-wrap gap-3 border-t border-border pt-6">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`font-display text-[10px] tracking-[0.14em] uppercase px-3 py-1.5 border transition-colors ${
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

      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-20 md:pb-28">
        <div className="flex flex-col gap-24">
          {projects.map((project, i) => (
            <article key={project.id} className="group">
              <Link href={`/projects/${project.id}`}>
                <div
                  className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start ${
                    i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-col justify-center">
                    <div className="flex items-baseline justify-between mb-6">
                      <span className="font-display text-[10px] tracking-widest text-muted-foreground">
                        {project.id}
                      </span>
                      <span className="font-display text-[10px] tracking-[0.14em] uppercase text-accent">
                        {project.category}
                      </span>
                    </div>
                    <h2 className="font-jp text-2xl md:text-3xl text-foreground leading-[1.7] mb-4 text-balance group-hover:text-primary transition-colors">
                      {project.title}
                    </h2>
                    <p className="font-jp text-sm text-muted-foreground leading-[2] mb-6">
                      {project.description}
                    </p>
                    <div className="border-t border-border pt-4 grid grid-cols-2 gap-4">
                      <div>
                        <p className="font-display text-[10px] tracking-[0.14em] uppercase text-muted-foreground mb-1">
                          Year
                        </p>
                        <p className="font-display text-xs text-foreground">{project.year}</p>
                      </div>
                      <div>
                        <p className="font-display text-[10px] tracking-[0.14em] uppercase text-muted-foreground mb-1">
                          Location
                        </p>
                        <p className="font-jp text-xs text-foreground">{project.location}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="font-display text-[10px] tracking-[0.14em] uppercase text-muted-foreground mb-1">
                          Team
                        </p>
                        <p className="font-jp text-xs text-foreground">{project.collaborators}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
