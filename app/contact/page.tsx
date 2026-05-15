import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-transparent text-foreground">
      <Navigation />

      {/* Page header */}
      <div className="pt-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-3">
              <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                Contact
              </p>
            </div>
            <div className="md:col-span-7">
              <h1 className="font-serif text-4xl md:text-5xl text-foreground leading-tight text-balance">
                Get in Touch
              </h1>
              <p className="mt-6 text-sm text-muted-foreground leading-relaxed max-w-xl">
                We welcome enquiries from prospective graduate students, collaborators,
                and institutions. Please reach out via email for all general
                correspondence.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact info + form */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-20 md:pb-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 border-t border-border pt-16">
          {/* Info */}
          <div className="md:col-span-4 flex flex-col gap-10">
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-3">
                Address
              </p>
              <p className="text-sm text-foreground leading-relaxed">
                Shimohigoshi Laboratory<br />
                Department of Architecture<br />
                Faculty of Engineering and Design<br />
                Hosei University<br />
                2-17-1 Fujimi, Chiyoda-ku<br />
                Tokyo 102-8160, Japan
              </p>
            </div>

            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-3">
                Email
              </p>
              <a
                href="mailto:shimohigoshi-lab@hosei.ac.jp"
                className="text-sm text-foreground hover:text-accent transition-colors"
              >
                shimohigoshi-lab@hosei.ac.jp
              </a>
            </div>

            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-3">
                Office Hours
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Monday &ndash; Friday<br />
                10:00 &ndash; 17:00 JST<br />
                <span className="text-[11px] text-muted-foreground/70">(During academic semester)</span>
              </p>
            </div>

            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-3">
                Admissions
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Prospective graduate students are encouraged to review our research
                before contacting. We accept applications through the Hosei University
                Graduate School admissions process.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-7">
            <form className="flex flex-col gap-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="name"
                    className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    required
                    className="bg-transparent border-b border-border pb-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-foreground transition-colors"
                    placeholder="Your full name"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="email"
                    className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    className="bg-transparent border-b border-border pb-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-foreground transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="subject"
                  className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  className="bg-transparent border-b border-border pb-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-foreground transition-colors"
                  placeholder="Reason for contact"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  className="bg-transparent border-b border-border pb-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-foreground transition-colors resize-none"
                  placeholder="Your message"
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="text-[10px] tracking-[0.2em] uppercase bg-foreground text-primary-foreground px-8 py-3 hover:bg-accent transition-colors"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
