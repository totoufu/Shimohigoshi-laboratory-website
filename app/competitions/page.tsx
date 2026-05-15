import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const competitions = [
  {
    year: "2025",
    title: "Japan Architectural Design Competition",
    result: "1st Prize",
    team: "Shimohigoshi K., Tanaka R., Mori S.",
    organiser: "Japan Institute of Architects",
    brief:
      "Housing for ageing communities on the urban periphery. The proposal reorganised domestic space around shared thresholds, proposing a new grammar for intergenerational living at neighbourhood scale.",
    highlight: true,
  },
  {
    year: "2024",
    title: "Tokai Student Architecture Award",
    result: "2nd Prize",
    team: "Ito Y., Nakamura H.",
    organiser: "Tokai Branch, AIJ",
    brief:
      "A library integrated into a hillside park. The scheme used section to negotiate topography, burying stacks within the slope and opening reading rooms towards distant views.",
    highlight: false,
  },
  {
    year: "2024",
    title: "SD Review — Invited Submission",
    result: "Selected",
    team: "Shimohigoshi K., Suzuki A.",
    organiser: "Kajima Publishing",
    brief:
      "An archival intervention within a decommissioned industrial building in Koto Ward, Tokyo, converting the structure for use as a community archive and workshop.",
    highlight: false,
  },
  {
    year: "2023",
    title: "JIA Kanto Student Design Competition",
    result: "Honourable Mention",
    team: "Mori S., Watanabe K.",
    organiser: "Japan Institute of Architects, Kanto Chapter",
    brief:
      "Rethinking the pedestrian interface of commercial streets in central Tokyo. The proposal inserted a continuous shaded colonnade through three city blocks, activating ground-floor uses.",
    highlight: false,
  },
  {
    year: "2022",
    title: "Obayashi Student Architecture Award",
    result: "3rd Prize",
    team: "Tanaka R., Ito Y.",
    organiser: "Obayashi Foundation",
    brief:
      "A school for a declining rural village in Nagano Prefecture, designed as a loose cluster of small pavilions set within existing agricultural terraces.",
    highlight: false,
  },
  {
    year: "2022",
    title: "International Competition for a Public Bath, Osaka",
    result: "Finalist",
    team: "Shimohigoshi K., Nakamura H., Suzuki A.",
    organiser: "Osaka Municipal Government",
    brief:
      "A contemporary sento (public bath) for a mixed-use waterfront district. The entry explored the ritual of bathing as a programme for civic gathering.",
    highlight: false,
  },
]

export default function CompetitionsPage() {
  return (
    <div className="min-h-screen bg-transparent text-foreground">
      <Navigation />

      {/* Page header */}
      <div className="pt-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-3">
              <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                Competitions
              </p>
            </div>
            <div className="md:col-span-7">
              <h1 className="font-serif text-4xl md:text-5xl text-foreground leading-tight text-balance">
                Competition Results
              </h1>
              <p className="mt-6 text-sm text-muted-foreground leading-relaxed max-w-xl">
                Design competitions form an important part of the laboratory&apos;s
                practice — a space for speculative work, disciplinary critique, and
                tested experimentation outside the constraints of commission.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-20 md:pb-28">
        <div className="border-t border-border">
          {competitions.map((comp, i) => (
            <div
              key={i}
              className={`grid grid-cols-1 md:grid-cols-12 gap-4 py-8 border-b border-border transition-colors hover:bg-secondary/40 ${
                comp.highlight ? "bg-secondary/60" : ""
              }`}
            >
              <div className="md:col-span-1">
                <span className="text-[10px] tracking-widest text-muted-foreground">
                  {comp.year}
                </span>
              </div>
              <div className="md:col-span-4">
                <h2 className="font-serif text-base text-foreground leading-snug mb-1">
                  {comp.title}
                </h2>
                <p className="text-[10px] tracking-wide text-muted-foreground">
                  {comp.organiser}
                </p>
              </div>
              <div className="md:col-span-4">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {comp.brief}
                </p>
                <p className="text-[10px] tracking-wide text-muted-foreground mt-2">
                  Team: {comp.team}
                </p>
              </div>
              <div className="md:col-span-3 md:text-right">
                <span
                  className={`text-[10px] tracking-[0.14em] uppercase font-medium ${
                    comp.result === "1st Prize" ? "text-accent" : "text-muted-foreground"
                  }`}
                >
                  {comp.result}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
