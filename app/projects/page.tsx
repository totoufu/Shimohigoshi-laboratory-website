import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const projects = [
  {
    id: "01",
    title: "ZAGプロジェクト",
    year: "2024",
    category: "Self Build",
    location: "鎌倉市材木座",
    collaborators: "下吹越研究室 学生メンバー",
    description:
      "鎌倉市材木座の住宅に併設するガレージを、学生が設計からセルフビルドまで行ったプロジェクトです。",
    image: "/images/project-zag.png",
  },
  {
    id: "02",
    title: "T邸ゾリンガーラメラアーチ",
    year: "2023",
    category: "Wood Structure",
    location: "東京都内",
    collaborators: "下吹越研究室",
    description:
      "ゾリンガーシステムを用いて、フラワーアーチを制作した木構造のプロジェクトです。",
    image: "/images/project-zollinger-arch.png",
  },
  {
    id: "03",
    title: "お地蔵様プロジェクト",
    year: "2023",
    category: "Reconstruction",
    location: "東北地方",
    collaborators: "下吹越研究室",
    description:
      "東日本大震災で流出した祠とお地蔵様を再建した、地域と関わる実践プロジェクトです。",
    image: "/images/project-ojizo.png",
  },
  {
    id: "04",
    title: "「アルヴァ・アールトとフィンランド」展",
    year: "2022",
    category: "Exhibition",
    location: "展示会場",
    collaborators: "下吹越研究室",
    description:
      "フィンランドの自然や生活を、アアルト建築を通して紹介した展示プロジェクトです。",
    image: "/images/project-aalto.png",
  },
]

const categories = ["All", "Self Build", "Wood Structure", "Reconstruction", "Exhibition"]

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-transparent text-foreground">
      <Navigation />

      <div className="pt-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-3">
              <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                Projects
              </p>
            </div>
            <div className="md:col-span-7">
              <h1 className="text-4xl md:text-5xl text-foreground leading-tight text-balance">
                Project Archive
              </h1>
              <p className="mt-6 text-sm text-muted-foreground leading-relaxed max-w-xl">
                A record of design and research projects produced by the laboratory.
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

      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-20 md:pb-28">
        <div className="flex flex-col gap-24">
          {projects.map((project, i) => (
            <article key={project.id}>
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
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-col justify-center">
                  <div className="flex items-baseline justify-between mb-6">
                    <span className="text-[10px] tracking-widest text-muted-foreground">
                      {project.id}
                    </span>
                    <span className="text-[10px] tracking-[0.14em] uppercase text-accent">
                      {project.category}
                    </span>
                  </div>
                  <h2 className="font-jp text-2xl md:text-3xl text-foreground leading-[1.7] mb-4 text-balance">
                    {project.title}
                  </h2>
                  <p className="font-jp text-sm text-muted-foreground leading-[2] mb-6">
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
                      <p className="font-jp text-xs text-foreground">{project.location}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-[10px] tracking-[0.14em] uppercase text-muted-foreground mb-1">
                        Team
                      </p>
                      <p className="font-jp text-xs text-foreground">{project.collaborators}</p>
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
