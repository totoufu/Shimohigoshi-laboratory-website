import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { newsItems } from "@/app/data/news"

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-transparent text-foreground">
      <Navigation />

      <div className="pt-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-3">
              <p className="font-display text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                News & Topics
              </p>
            </div>
            <div className="md:col-span-7">
              <h1 className="font-display text-[22px] md:text-[42px] lg:text-[54px] text-foreground leading-[1.45] text-balance">
                Latest News
              </h1>
              <p className="font-jp mt-6 text-sm text-muted-foreground leading-relaxed max-w-xl">
                下吹越研究室の最新ニュース、サイトのアップデート情報です。
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="max-w-4xl mx-auto px-6 lg:px-12 pb-20 md:pb-28">
        <div className="flex flex-col border-t border-border">
          {newsItems.map((item) => {
            const ContentWrapper = item.href ? Link : "div"
            return (
              <ContentWrapper
                key={item.id}
                href={item.href || "#"}
                className={`flex flex-col md:flex-row md:items-center justify-between py-8 border-b border-border group ${item.href ? 'hover:bg-accent/5 transition-colors cursor-pointer' : ''}`}
                target={item.href?.startsWith("http") ? "_blank" : undefined}
                rel={item.href?.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-12">
                  <span className="font-display text-[11px] tracking-widest text-muted-foreground min-w-[100px]">
                    {item.date}
                  </span>
                  <h3 className={`font-jp text-base md:text-lg text-foreground group-hover:text-primary transition-colors ${item.href ? 'underline-offset-4 group-hover:underline' : ''}`}>
                    {item.title}
                  </h3>
                </div>
                <div className="mt-4 md:mt-0">
                  <span className="font-display text-[10px] tracking-[0.14em] uppercase text-accent border border-accent/20 px-3 py-1 rounded-full">
                    {item.tag}
                  </span>
                </div>
              </ContentWrapper>
            )
          })}
        </div>
      </section>

      <Footer />
    </div>
  )
}
