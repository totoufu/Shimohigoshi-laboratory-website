import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const members = [
  {
    name: "下吹越 武人",
    role: "教授 / Taketo Shimohigoshi",
    bio: "1965年広島県生まれ。1988年横浜国立大学工学部建築学科卒業、1990年同大学院修了後、北川原温建築都市研究所を経て1997年にA.A.E.を設立。2011年より法政大学デザイン工学部教授。建築設計と都市研究の両輪で活動を展開している。",
    profile: [
      "1965 広島県生まれ",
      "1988 横浜国立大学工学部建築学科卒業",
      "1990 同大学院修了、北川原温建築都市研究所入社",
      "1997 Ａ．Ａ．Ｅ．設立",
      "2004 法政大学非常勤講師",
      "2009 法政大学デザイン工学部准教授",
      "2011 法政大学デザイン工学部教授"
    ],
    image: "/images/prof-1.png"
  }
]

const students = [
  {
    course: "修士 2年",
    names: ["横田 裕己", "宮地 夏生", "小山 泰星", "津田 梓", "吉田 論", "佐藤 珠怜", "平田 萌登"]
  },
  {
    course: "修士 1年",
    names: ["小森 空", "松島 ひなた", "三浦 慶祐", "大塚 健太朗", "清水 慈元", "梶ヶ谷 友花", "苟 笑鋭", "田村 光"]
  },
  {
    course: "学部 4年",
    names: ["加藤 潤", "髙田 彩加", "柳澤 潤", "井上 幹大", "石井 寛也", "大木 陽人", "成瀨 公紀", "野澤 大樹", "溝口 天授", "三好 侑良", "椋木 ひろか", "尹 崇豪"]
  }
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-transparent text-foreground">
      <Navigation />

      <div className="pt-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-3">
              <p className="font-display text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                About Lab
              </p>
            </div>
            <div className="md:col-span-7">
              <h1 className="font-display text-[22px] md:text-[42px] lg:text-[54px] text-foreground leading-[1.45] text-balance">
                Architectural and Urban Space Lab
              </h1>
              <p className="font-jp mt-6 text-sm text-muted-foreground leading-relaxed max-w-xl">
                下吹越研究室は、法政大学デザイン工学部建築学科に所属する研究室です。
                建築設計（Design）と都市空間のリサーチ（Research）を活動の両輪とし、
                現代における都市のあり方や、建築が社会に対して持ちうる可能性を日々探究しています。
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Professor Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-20 md:pb-28">
        <h2 className="font-display text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-10">
          Professor
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start border-t border-border pt-12">
          <div className="md:col-span-4 lg:col-span-3">
            <div className="relative aspect-[3/4] bg-secondary overflow-hidden">
              <Image
                src={members[0].image}
                alt={members[0].name}
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="md:col-span-8 lg:col-span-7">
            <div className="mb-8">
              <h3 className="font-jp text-2xl text-foreground mb-1">{members[0].name}</h3>
              <p className="font-display text-[10px] tracking-widest text-accent uppercase">
                {members[0].role}
              </p>
            </div>
            <p className="font-jp text-sm text-muted-foreground leading-[2] mb-10">
              {members[0].bio}
            </p>
            <div className="space-y-2">
              <p className="font-display text-[10px] tracking-widest text-muted-foreground uppercase border-b border-border pb-2 mb-4">
                Profile
              </p>
              {members[0].profile.map((line, i) => (
                <p key={i} className="font-jp text-xs text-muted-foreground leading-relaxed">
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Members Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-20 md:pb-28">
        <h2 className="font-display text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-10">
          Lab Members (2025)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {students.map((group, i) => (
            <div key={i} className="border-t border-border pt-6">
              <h4 className="font-jp text-xs font-bold text-foreground mb-4 opacity-50">
                {group.course}
              </h4>
              <ul className="space-y-2">
                {group.names.map((name, j) => (
                  <li key={j} className="font-jp text-sm text-foreground">
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
