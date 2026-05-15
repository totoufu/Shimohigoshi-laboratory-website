import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-transparent text-foreground">
      <Navigation />

      <div className="pt-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-3">
              <p className="font-display text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                Contact
              </p>
            </div>
            <div className="md:col-span-7">
              <h1 className="font-display text-[22px] md:text-[42px] lg:text-[54px] text-foreground leading-[1.45] text-balance">
                Get in Touch
              </h1>
              <p className="font-jp mt-6 text-sm text-muted-foreground leading-relaxed max-w-xl">
                研究室への問い合わせ、ゼミ見学、大学院入試、研究生の出願を希望される方は、
                下記メールアドレスまでお気軽にご連絡ください。
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-20 md:pb-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 border-t border-border pt-16">
          {/* Info */}
          <div className="md:col-span-4 flex flex-col gap-10">
            <div>
              <p className="font-display text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-3">
                Email
              </p>
              <a
                href="mailto:hoseishimolab@gmail.com"
                className="font-display text-sm text-foreground hover:text-accent transition-colors"
              >
                hoseishimolab@gmail.com
              </a>
            </div>

            <div>
              <p className="font-display text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-3">
                Address
              </p>
              <p className="font-jp text-sm text-foreground leading-relaxed">
                法政大学 市ヶ谷キャンパス 市谷田町校舎（デザイン工学部）<br />
                〒162-0843<br />
                東京都新宿区市谷田町2-33
              </p>
            </div>

            <div className="pt-4 border-t border-border">
              <p className="font-jp text-[11px] text-muted-foreground leading-relaxed">
                ※ゼミ見学や入学希望の方は、事前にメールにてご連絡をお願いいたします。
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
                    className="font-display text-[10px] tracking-[0.2em] uppercase text-muted-foreground"
                  >
                    Name / お名前
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    required
                    className="bg-transparent border-b border-border pb-2 font-jp text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-foreground transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="email"
                    className="font-display text-[10px] tracking-[0.2em] uppercase text-muted-foreground"
                  >
                    Email / メールアドレス
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    className="bg-transparent border-b border-border pb-2 font-display text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-foreground transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="subject"
                  className="font-display text-[10px] tracking-[0.2em] uppercase text-muted-foreground"
                >
                  Subject / 件名
                </label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  className="bg-transparent border-b border-border pb-2 font-jp text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-foreground transition-colors"
                  placeholder="Inquiry subject"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="font-display text-[10px] tracking-[0.2em] uppercase text-muted-foreground"
                >
                  Message / 本文
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  className="bg-transparent border-b border-border pb-2 font-jp text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-foreground transition-colors resize-none"
                  placeholder="Your message"
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="font-display text-[10px] tracking-[0.2em] uppercase bg-foreground text-primary-foreground px-10 py-4 hover:bg-accent transition-colors"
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
