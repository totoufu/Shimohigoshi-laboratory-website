import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const newsItems = [
  {
    date: "2025 / 05 / 08",
    tag: "Publication",
    title: "Paper published in Journal of Architecture and Urbanism",
    body: "Our paper 'Block Subdivision and Dwelling Density in Postwar Tokyo', co-authored by Shimohigoshi K. and Tanaka R., has been published in the latest issue of the Journal of Architecture and Urbanism. The paper traces the relationship between cadastral subdivision and dwelling density across three postwar wards of Tokyo.",
  },
  {
    date: "2025 / 03 / 22",
    tag: "Award",
    title: "First Prize, Japan Architectural Design Competition 2025",
    body: "The laboratory team received the first prize at the Japan Architectural Design Competition 2025. The project — Collective Housing for Ageing Communities — proposed an intergenerational housing type for Tokyo's outer wards, organised around shared gardens and graduated privacy.",
  },
  {
    date: "2025 / 01 / 18",
    tag: "Event",
    title: "Lab open day — Spring semester exhibition",
    body: "The laboratory held its annual open day in the Faculty of Engineering and Design building. Student work from the autumn studio and ongoing research projects were exhibited. We were joined by alumni, faculty, and guests from practice.",
  },
  {
    date: "2024 / 12 / 05",
    tag: "Lecture",
    title: "Invited lecture at University of Tokyo, Graduate School",
    body: "Professor Shimohigoshi delivered an invited lecture at the Graduate School of Engineering, University of Tokyo, presenting ongoing research on typomorphology and postwar housing in Japan. The lecture was followed by a seminar with doctoral students.",
  },
  {
    date: "2024 / 10 / 14",
    tag: "Exhibition",
    title: "Work exhibited at Tokyo Architecture Week",
    body: "Selected projects and research drawings from the laboratory were included in the annual Tokyo Architecture Week exhibition at 3331 Arts Chiyoda. The display presented work from the past three years alongside a short catalogue.",
  },
  {
    date: "2024 / 09 / 01",
    tag: "Admission",
    title: "New graduate students join the laboratory",
    body: "The laboratory welcomes four new graduate students for the 2024 academic year. Their research topics include urban morphology in Osaka, co-housing in South Korea, prefabricated construction systems, and the architecture of small public spaces.",
  },
]

const tags = ["All", "Publication", "Award", "Event", "Lecture", "Exhibition", "Admission"]

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-transparent text-foreground">
      <Navigation />

      {/* Page header */}
      <div className="pt-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-3">
              <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                News
              </p>
            </div>
            <div className="md:col-span-7">
              <h1 className="font-serif text-4xl md:text-5xl text-foreground leading-tight text-balance">
                News &amp; Updates
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Filter tags */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-12">
        <div className="flex flex-wrap gap-2 border-t border-border pt-6">
          {tags.map((tag) => (
            <button
              key={tag}
              className={`text-[10px] tracking-[0.14em] uppercase px-3 py-1.5 border transition-colors ${
                tag === "All"
                  ? "border-foreground bg-foreground text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* News list */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-20 md:pb-28">
        <div className="flex flex-col">
          {newsItems.map((item, i) => (
            <article
              key={i}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 py-10 border-t border-border last:border-b"
            >
              <div className="md:col-span-2">
                <p className="text-[10px] tracking-[0.14em] uppercase text-muted-foreground">
                  {item.date}
                </p>
                <p className="text-[10px] tracking-[0.14em] uppercase text-accent mt-1">
                  {item.tag}
                </p>
              </div>
              <div className="md:col-span-7">
                <h2 className="font-serif text-xl text-foreground leading-snug mb-3">
                  {item.title}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
