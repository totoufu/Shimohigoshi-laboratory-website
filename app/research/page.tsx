import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const researchAreas = [
  {
    index: "01",
    title: "Urban Morphology",
    description:
      "We study the spatial structure of Japanese cities through morphological analysis — mapping street networks, block patterns, lot configurations, and building types. Our research traces how urban form evolves in response to infrastructure, governance, population change, and cultural practice.",
    keywords: ["Tokyo", "Density", "Typomorphology", "Historical mapping"],
  },
  {
    index: "02",
    title: "Collective Housing",
    description:
      "From post-war danchi to contemporary co-housing, the laboratory investigates modes of collective dwelling — their spatial organisation, social life, and capacity to adapt over time. We examine both canonical precedents and overlooked examples across Japan and East Asia.",
    keywords: ["Danchi", "Co-housing", "Dwelling", "Social space"],
  },
  {
    index: "03",
    title: "Architectural Typology",
    description:
      "Typological research examines the deep grammar of building types — the stable forms that underlie architectural diversity. We compare types across cultures and periods, exploring how typological inheritance shapes contemporary design possibilities.",
    keywords: ["Type theory", "Comparative study", "History", "Form"],
  },
  {
    index: "04",
    title: "Design Practice & Research",
    description:
      "The laboratory integrates design work into its research agenda. Studio projects become research instruments — tools for testing hypotheses about form, programme, and site. We reflect critically on the relationship between academic knowledge and built practice.",
    keywords: ["Research by design", "Studio", "Method", "Practice"],
  },
]

const selectedPublications = [
  {
    year: "2025",
    authors: "Shimohigoshi, K., Tanaka, R.",
    title: "Block Subdivision and Dwelling Density in Postwar Tokyo",
    journal: "Journal of Architecture and Urbanism",
    volume: "49(2), pp. 112–128",
  },
  {
    year: "2024",
    authors: "Shimohigoshi, K., Mori, S., Ito, Y.",
    title: "Danchi Typology and Its Contemporary Transformations",
    journal: "AIJ Journal of Architecture and Planning",
    volume: "89(818), pp. 45–60",
  },
  {
    year: "2023",
    authors: "Shimohigoshi, K.",
    title: "Towards an Architecture of the Ordinary: Type, Repetition, and Variation",
    journal: "Architectural Theory Review",
    volume: "27(1), pp. 3–22",
  },
  {
    year: "2022",
    authors: "Shimohigoshi, K., Nakamura, H.",
    title: "Street-level Domesticity in Commercial Districts of Central Tokyo",
    journal: "Urban Morphology",
    volume: "26(2), pp. 99–115",
  },
]

export default function ResearchPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      {/* Page header */}
      <div className="pt-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-3">
              <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                Research
              </p>
            </div>
            <div className="md:col-span-7">
              <h1 className="font-serif text-4xl md:text-5xl text-foreground leading-tight text-balance">
                Research Themes &amp; Publications
              </h1>
              <p className="mt-6 text-sm text-muted-foreground leading-relaxed max-w-xl">
                The laboratory pursues long-form research in architecture and urbanism,
                combining analytical methods with design inquiry. Our work is situated
                within contemporary Japan while engaging broader questions of form,
                type, and collective life.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Research image */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-20">
        <div className="relative w-full h-[50vh] overflow-hidden">
          <Image
            src="/images/research-01.jpg"
            alt="Research drawings at Shimohigoshi Laboratory"
            fill
            className="object-cover grayscale"
          />
        </div>
      </div>

      {/* Research areas */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-20 md:pb-28">
        <div className="border-t border-border mb-0">
          {researchAreas.map((area) => (
            <div
              key={area.index}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 py-10 border-b border-border"
            >
              <div className="md:col-span-1">
                <span className="text-[10px] tracking-widest text-muted-foreground">
                  {area.index}
                </span>
              </div>
              <div className="md:col-span-4">
                <h2 className="font-serif text-xl text-foreground">{area.title}</h2>
              </div>
              <div className="md:col-span-5">
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {area.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {area.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="text-[10px] tracking-[0.14em] uppercase border border-border px-2 py-1 text-muted-foreground"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Publications */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="border-t border-border" />
      </div>
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 md:py-28">
        <h2 className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-12">
          Selected Publications
        </h2>
        <div className="flex flex-col">
          {selectedPublications.map((pub, i) => (
            <div
              key={i}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 py-6 border-t border-border last:border-b"
            >
              <span className="md:col-span-1 text-[10px] tracking-widest text-muted-foreground">
                {pub.year}
              </span>
              <div className="md:col-span-11">
                <p className="text-[11px] text-muted-foreground tracking-wide mb-1">
                  {pub.authors}
                </p>
                <p className="font-serif text-base text-foreground leading-snug mb-1">
                  {pub.title}
                </p>
                <p className="text-xs text-muted-foreground">
                  <em>{pub.journal}</em>, {pub.volume}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
