import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const members = [
  {
    name: "Shimohigoshi Kenji",
    role: "Professor",
    bio: "Kenji Shimohigoshi is Professor of Architecture at Hosei University. He studied at the University of Tokyo and ETH Zurich, and has led the laboratory since 2012. His research focuses on urban morphology, housing typology, and the relationship between form and collective life.",
    degrees: "Dr. Arch, ETH Zurich (2006) · M.Arch, University of Tokyo (2001)",
  },
  {
    name: "Tanaka Ryoko",
    role: "Associate Professor",
    bio: "Ryoko Tanaka joined the laboratory in 2018. Her research investigates the spatial history of Japanese danchi housing estates, tracing their transformation from the postwar period to the present.",
    degrees: "Dr. Arch, Waseda University (2017)",
  },
  {
    name: "Mori Shunsuke",
    role: "Project Researcher",
    bio: "Shunsuke Mori completed his doctoral degree at Hosei University under Professor Shimohigoshi. He currently leads the laboratory's collaborative project on co-housing in East Asian cities.",
    degrees: "Dr. Arch, Hosei University (2022)",
  },
]

const graduate = [
  { name: "Ito Yuki", program: "Doctoral course, 2nd year", topic: "Street-level domesticity in mixed-use commercial districts" },
  { name: "Nakamura Haruto", program: "Doctoral course, 1st year", topic: "Prefabricated construction systems and dwelling flexibility" },
  { name: "Suzuki Aoi", program: "Master's course, 2nd year", topic: "Public space typology in post-industrial Tokyo" },
  { name: "Watanabe Kana", program: "Master's course, 2nd year", topic: "Community gardens as urban infrastructure" },
  { name: "Fujimoto Ren", program: "Master's course, 1st year", topic: "Housing for single-person households in Tokyo" },
  { name: "Kobayashi Mei", program: "Master's course, 1st year", topic: "Morphological analysis of Osaka's shitamachi districts" },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-transparent text-foreground">
      <Navigation />

      {/* Page header */}
      <div className="pt-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-3">
              <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                About
              </p>
            </div>
            <div className="md:col-span-7">
              <h1 className="font-serif text-4xl md:text-5xl text-foreground leading-tight text-balance">
                Shimohigoshi Laboratory
              </h1>
              <p className="mt-6 text-sm text-muted-foreground leading-relaxed max-w-xl">
                The laboratory was founded in 2012 within the Department of Architecture
                at Hosei University. We work at the intersection of architectural design
                and urban research, bringing together faculty and students in sustained
                inquiry into the built environment.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Lab image */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-20">
        <div className="relative w-full h-[55vh] overflow-hidden">
          <Image
            src="/images/about.jpg"
            alt="Shimohigoshi Laboratory studio"
            fill
            className="object-cover grayscale"
          />
        </div>
      </div>

      {/* Faculty */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-20 md:pb-28">
        <h2 className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-10">
          Faculty &amp; Researchers
        </h2>
        <div className="flex flex-col">
          {members.map((member, i) => (
            <div
              key={i}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 py-10 border-t border-border last:border-b"
            >
              <div className="md:col-span-3">
                <h3 className="font-serif text-base text-foreground">{member.name}</h3>
                <p className="text-[10px] tracking-[0.14em] uppercase text-accent mt-1">
                  {member.role}
                </p>
              </div>
              <div className="md:col-span-6">
                <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
              </div>
              <div className="md:col-span-3">
                <p className="text-[10px] text-muted-foreground leading-relaxed">
                  {member.degrees}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="border-t border-border" />
      </div>

      {/* Graduate students */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 md:py-28">
        <h2 className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-10">
          Graduate Students
        </h2>
        <div className="flex flex-col">
          {graduate.map((student, i) => (
            <div
              key={i}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 py-5 border-t border-border last:border-b"
            >
              <div className="md:col-span-3">
                <p className="font-serif text-sm text-foreground">{student.name}</p>
                <p className="text-[10px] tracking-wide text-muted-foreground mt-0.5">
                  {student.program}
                </p>
              </div>
              <div className="md:col-span-8">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {student.topic}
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
