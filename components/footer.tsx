import Link from "next/link"

const footerLinks = [
  { href: "/research", label: "Research" },
  { href: "/projects", label: "Projects" },
  { href: "/competitions", label: "Competitions" },
  { href: "/news", label: "News" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-background mt-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Identity */}
          <div className="flex flex-col gap-3">
            <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
              Hosei University
            </p>
            <p className="text-sm font-semibold tracking-[0.06em] uppercase text-foreground">
              Shimohigoshi Laboratory
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed mt-1">
              Department of Architecture<br />
              Faculty of Engineering and Design<br />
              Tokyo, Japan
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-3">
            <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-1">
              Navigation
            </p>
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors tracking-wide w-fit"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-1">
              Contact
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              shimohigoshi-lab@hosei.ac.jp
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              2-17-1 Fujimi, Chiyoda-ku<br />
              Tokyo 102-8160, Japan
            </p>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="text-[10px] tracking-[0.14em] uppercase text-muted-foreground">
            &copy; {new Date().getFullYear()} Shimohigoshi Laboratory, Hosei University
          </p>
          <p className="text-[10px] tracking-[0.14em] uppercase text-muted-foreground">
            Architecture &middot; City &middot; Research &middot; Design
          </p>
        </div>
      </div>
    </footer>
  )
}
