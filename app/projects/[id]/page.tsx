import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { projects } from "@/app/data/projects"

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }))
}

export default async function ProjectDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const project = projects.find((p) => p.id === id)

  if (!project) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-transparent text-foreground">
      <Navigation />

      <div className="pt-24 pb-16 px-6 lg:px-12 max-w-5xl mx-auto">
        {/* Header Section */}
        <header className="mb-16">
          <div className="flex items-baseline gap-4 mb-4">
            <span className="font-display text-[12px] tracking-widest text-muted-foreground">
              {project.id}
            </span>
            <span className="font-display text-[12px] tracking-[0.14em] uppercase text-accent">
              {project.category}
            </span>
          </div>
          <h1 className="font-jp text-3xl md:text-4xl lg:text-5xl text-foreground leading-[1.5] mb-8 text-balance">
            {project.title}
          </h1>

          <div className="border-t border-b border-border py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <p className="font-display text-[10px] tracking-[0.14em] uppercase text-muted-foreground mb-1">
                Year
              </p>
              <p className="font-display text-sm text-foreground">{project.year}</p>
            </div>
            <div>
              <p className="font-display text-[10px] tracking-[0.14em] uppercase text-muted-foreground mb-1">
                Location
              </p>
              <p className="font-jp text-sm text-foreground">{project.location}</p>
            </div>
            <div className="col-span-2 md:col-span-2">
              <p className="font-display text-[10px] tracking-[0.14em] uppercase text-muted-foreground mb-1">
                Collaborators
              </p>
              <p className="font-jp text-sm text-foreground">{project.collaborators}</p>
            </div>
          </div>
        </header>

        {/* Hero Image */}
        <div className="relative aspect-[16/9] md:aspect-[2/1] overflow-hidden mb-16 bg-secondary">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Content Section */}
        <div className="max-w-3xl mx-auto mb-24">
          <div className="space-y-8 font-jp text-[15px] md:text-[16px] text-foreground leading-[2.2] mb-12">
            {project.content.map((paragraph, idx) => {
              // Note links for 五感の建築
              if (paragraph.startsWith("http")) {
                return (
                  <p key={idx}>
                    <a href={paragraph} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline underline-offset-4">
                      {paragraph}
                    </a>
                  </p>
                )
              }
              if (paragraph.includes("http")) {
                const parts = paragraph.split(/(https?:\/\/[^\s]+)/g);
                return (
                  <p key={idx}>
                    {parts.map((part, i) => 
                      part.startsWith("http") ? (
                        <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline underline-offset-4">
                          {part}
                        </a>
                      ) : (
                        <span key={i}>{part}</span>
                      )
                    )}
                  </p>
                )
              }
              return <p key={idx}>{paragraph}</p>
            })}
          </div>

          {/* Additional Links */}
          {project.links && project.links.length > 0 && (
            <div className="border-t border-border pt-8 mt-12">
              <p className="font-display text-[10px] tracking-[0.14em] uppercase text-muted-foreground mb-4">
                Related Links
              </p>
              <div className="space-y-3">
                {project.links.map((link, idx) => (
                  <a 
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-jp text-sm text-foreground hover:text-accent transition-colors w-fit"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span className="underline underline-offset-4 decoration-border hover:decoration-accent">{link.title}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Image Gallery */}
        {project.images && project.images.length > 1 && (
          <div className="border-t border-border pt-16 mb-24">
            <h3 className="font-display text-xl mb-10 text-center uppercase tracking-widest text-muted-foreground">Gallery</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {project.images.map((imgUrl, idx) => (
                <div key={idx} className="relative aspect-square overflow-hidden bg-secondary">
                  <Image
                    src={imgUrl}
                    alt={`${project.title} gallery image ${idx + 1}`}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Back Link */}
        <div className="text-center">
          <Link 
            href="/projects" 
            className="inline-block font-display text-[12px] tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors border-b border-transparent hover:border-foreground pb-1"
          >
            ← Back to Projects
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  )
}
