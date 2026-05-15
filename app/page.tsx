import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { HeroCarousel } from "@/components/hero-carousel"

const heroSlides = [
  {
    src: "/images/hero-01.jpg",
    alt: "Interior concrete wall with light at Le Corbusier architecture site",
  },
  {
    src: "/images/hero-02.jpg",
    alt: "Pastoral landscape visited by the laboratory",
  },
  {
    src: "/images/hero-03.jpg",
    alt: "Interior view with windows and warm light",
  },
  {
    src: "/images/hero-04.jpg",
    alt: "Modernist white building exterior",
  },
  {
    src: "/images/hero-05.jpg",
    alt: "Laboratory group photo in front of architecture",
  },
  {
    src: "/images/hero-06.jpg",
    alt: "Laboratory members in front of sculptural architecture",
  },
  {
    src: "/images/hero-07.jpg",
    alt: "Laboratory group photo under concrete frame",
  },
  {
    src: "/images/hero-08.jpg",
    alt: "Laboratory group photo on rooftop architecture site",
  },
  {
    src: "/images/hero-09.jpg",
    alt: "Student standing by modernist building facade",
  },
]

const featuredProjects = [
  {
    id: "01",
    title: "ZAGプロジェクト",
    year: "2024",
    category: "Self Build",
    image: "/images/project-zag.png",
    href: "/projects",
    description:
      "鎌倉市材木座の住宅に併設するガレージを、学生が設計からセルフビルドまで行ったプロジェクトです。",
  },
  {
    id: "02",
    title: "T邸ゾリンガーラメラアーチ",
    year: "2023",
    category: "Wood Structure",
    image: "/images/project-zollinger-arch.png",
    href: "/projects",
    description:
      "ゾリンガーシステムを用いて、フラワーアーチを制作した木構造のプロジェクトです。",
  },
  {
    id: "03",
    title: "お地蔵様プロジェクト",
    year: "2023",
    category: "Reconstruction",
    image: "/images/project-ojizo.png",
    href: "/projects",
    description:
      "東日本大震災で流出した祠とお地蔵様を再建した、地域と関わる実践プロジェクトです。",
  },
  {
    id: "04",
    title: "「アルヴァ・アールトとフィンランド」展",
    year: "2022",
    category: "Exhibition",
    image: "/images/project-aalto.png",
    href: "/projects",
    description:
      "フィンランドの自然や生活を、アアルト建築を通して紹介した展示プロジェクトです。",
  },
]

const researchThemes = [
  {
    index: "I",
    title: "都市形態学",
    description:
      "Analysis of spatial patterns in Japanese metropolitan areas through density, infrastructure, and social change.",
  },
  {
    index: "II",
    title: "集合住宅研究",
    description:
      "Investigation into modes of shared living, from post-war danchi to contemporary co-housing models.",
  },
  {
    index: "III",
    title: "建築類型論",
    description:
      "Comparative studies of building types across climates, cultures, and periods.",
  },
  {
    index: "IV",
    title: "設計実践とリサーチ",
    description:
      "Exploring how the laboratory and the studio inform and transform each other.",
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
    title: "Lab open day - Spring semester exhibition",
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
    <div className="min-h-screen bg-transparent text-foreground">
      <Navigation />

      <section className="pt-14">
        <div className="relative">
          <HeroCarousel slides={heroSlides} />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 lg:p-20 pointer-events-none">
            <div className="max-w-6xl">
              <h1 className="font-display text-[22px] md:text-[42px] lg:text-[54px] text-primary-foreground leading-[1.45] text-balance">
                Architectural and Urban Space Laboratory
              </h1>
              <p className="font-display text-[11px] md:text-[15px] lg:text-[18px] text-primary-foreground/82 leading-[1.8] mt-2">
                at Department of Architecture, Hosei University
              </p>
              <p className="font-jp text-[11px] md:text-[13px] text-primary-foreground/78 tracking-[0.18em] mt-6">
                法政大学デザイン工学部建築学科 下吹越研究室
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-3">
            <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground pt-1">
              Statement
            </p>
          </div>
          <div className="md:col-span-7">
            <div className="max-w-3xl">
              <p className="font-jp text-lg md:text-xl text-foreground leading-[1.95] text-pretty">
                日本の都市が建物の連鎖によってつくられているのであれば、ひとつの建築が都市を少しずつ変えていくこともできる。リサーチや実践を通して、建築と都市に内在する人間的・文化的現象を読み解き、これからの建築デザインの手法を探っていく。
              </p>
              <p className="font-jp mt-6 text-sm text-muted-foreground leading-8 max-w-2xl">
                法政大学デザイン工学部建築学科/法政大学大学院デザイン工学研究科建築学専攻
                下吹越研究室は2010年に発足した研究室です。意匠・設計を学びたい人を中心として、設計手法の研究やコンペなどのさまざまな活動を行っています。
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-border" />

      <section className="w-full py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-baseline justify-between mb-12">
            <h2 className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
              Projects
            </h2>
            <Link
              href="/projects"
              className="text-[10px] tracking-[0.18em] uppercase text-accent hover:text-foreground transition-colors"
            >
              View all &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {featuredProjects.map((project) => (
              <article key={project.id} className="group">
                <Link href={project.href} className="block">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-white/0 transition-colors duration-300 group-hover:bg-white/72" />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-foreground opacity-0 translate-y-3 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                      <p className="text-[10px] tracking-[0.16em] uppercase mb-2 text-foreground/75">
                        {project.category} / {project.year}
                      </p>
                      <h3 className="font-jp text-lg leading-[1.6] mb-2">
                        {project.title}
                      </h3>
                      <p className="font-jp text-xs leading-[1.9] text-foreground/80">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="border-t border-border" />

      <section className="w-full py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-baseline justify-between mb-12">
            <h2 className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
              Research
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
                className={`p-8 ${
                  i % 2 === 0 ? "md:border-r border-black/10" : ""
                } ${i < 2 ? "border-b border-black/10" : ""}`}
              >
                <span className="text-xs text-foreground/55 tracking-widest">
                  {theme.index}
                </span>
                <h3 className="font-jp text-xl text-foreground mt-2 mb-3">
                  {theme.title}
                </h3>
                <p className="text-sm text-foreground/72 leading-relaxed">
                  {theme.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="border-t border-border" />

      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 md:py-28">
        <div className="flex items-baseline justify-between mb-12">
          <h2 className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
            News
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
              <span className="col-span-12 md:col-span-8 text-base text-foreground leading-snug">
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
