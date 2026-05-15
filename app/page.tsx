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
    id: "06",
    title: "The Gateプロジェクト",
    year: "2025",
    category: "Research Project",
    image: "/images/gate/imgi_1_rectangle_large_type_2_b26b0205337aa53382681f4523cd6d2e.png",
    href: "/projects/09",
    description:
      "2025年度の「五感の建築」研究会では、ル・コルビュジエのラ・トゥーレット修道院にある正方形の門（Gate）を舞台に、五感が応答する建築の構造を1/10模型制作を通して可視化しました。",
  },
  {
    id: "01",
    title: "五感の建築",
    year: "2024",
    category: "Research Project",
    image: "/images/五感の建築-1024x538.jpg",
    href: "/projects/01",
    description:
      "2024年の1年間を通して行った「五感の建築」プロジェクト。緊張と緩和、光のコントラスト、設計者と観測者など多角的な視点から建築空間における五感の体験を探求しました。各班の研究報告はnoteにて公開されています。",
  },
  {
    id: "02",
    title: "ZAGプロジェクト",
    year: "2024",
    category: "Self Build",
    image: "/images/project_ZAG-1.png",
    href: "/projects/02",
    description:
      "鎌倉市材木座の住宅に併設するガレージを、学生が設計からセルフビルドまで行ったプロジェクトです。",
  },
  {
    id: "03",
    title: "T邸ゾリンガーラメラアーチ",
    year: "2023",
    category: "Wood Structure",
    image: "/images/project-zollinger-arch.png",
    href: "/projects/03",
    description:
      "ゾリンガーシステムを用いて、フラワーアーチを制作した木構造のプロジェクトです。",
  },
  {
    id: "04",
    title: "お地蔵様プロジェクト",
    year: "2023",
    category: "Reconstruction",
    image: "/images/project_OJ-1.png",
    href: "/projects/04",
    description:
      "東日本大震災で流出した祠とお地蔵様を再建した、地域と関わる実践プロジェクトです。",
  },
  {
    id: "05",
    title: "「アルヴァ・アールトとフィンランド」展",
    year: "2022",
    category: "Exhibition",
    image: "/images/project_alvar_aalto-1.png",
    href: "/projects/05",
    description:
      "フィンランドの自然や生活を、アアルト建築を通して紹介した展示プロジェクトです。",
  },
]

const researchThemes = [
  {
    id: "01",
    title: "フランスゼミ旅行",
    image: "/images/hero-01.jpg",
    href: "/research/05",
    description:
      "フランスの近現代建築を巡るゼミ旅行。ル・コルビュジエをはじめとする建築家たちの作品を実際に体験し、空間と光の関係を身体で学ぶフィールドワークです",
  },
  {
    id: "02",
    title: "鎌倉のささいなふるまいの気づきを記録する",
    image: "/images/research_wps-1.png",
    href: "/research/02",
    description:
      "山と海に囲まれた都市「鎌倉」を舞台に、滑川を軸に住宅から滲み出るふるまいが都市の中でどう変化しているのかを調査・分析し、鎌倉の都市構造を読み解くプロジェクトです。",
  },
  {
    id: "03",
    title: "ルイス・カーン「フィッシャー邸」研究",
    image: "/images/research_architects-1.png",
    href: "/research/03",
    description:
      "建築家の作品や図面などの資料を詳細にリサーチし、設計思想を読み解きます。2020年にはコロナ禍を契機に、これからの家のあり方を探るべく「フィッシャー邸」の映像作品を制作しました。",
  },
  {
    id: "04",
    title: "六角鬼丈「クレバスの家」調査研究",
    image: "/images/research_architects-4.png",
    href: "/research/04",
    description:
      "新建築住宅特集企画からの依頼により、六角鬼丈氏の自邸『クレバスの家』を調査研究しました。クレバスがもたらす光のグラデーションを中心に分析を行っています。",
  },
]

const latestNews = [
  {
    date: "2025 / 05",
    title: "下吹越研究室のWebサイトをリニューアルしました",
    tag: "News",
  },
  {
    date: "2024 / 12",
    title: "「五感の建築」プロジェクトの研究報告をnoteにまとめました",
    tag: "Publication",
  },
  {
    date: "2024 / 10",
    title: "各班の研究報告（江の浦測候所・鶴岡邸など）を順次公開",
    tag: "Research",
  },
  {
    date: "2023 / 07",
    title: "ニュース&トピックス 更新のお知らせ",
    tag: "Update",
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

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {researchThemes.map((theme) => (
              <article key={theme.id} className="group">
                <Link href={theme.href} className="block">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={theme.image}
                      alt={theme.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-white/0 transition-colors duration-300 group-hover:bg-white/72" />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-foreground opacity-0 translate-y-3 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                      <p className="text-[10px] tracking-[0.16em] uppercase mb-2 text-foreground/75">
                        Research / {theme.id}
                      </p>
                      <h3 className="font-jp text-lg leading-[1.6] mb-2">
                        {theme.title}
                      </h3>
                      <p className="font-jp text-xs leading-[1.9] text-foreground/80">
                        {theme.description}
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
