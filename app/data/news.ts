export interface NewsItem {
  id: string
  date: string
  title: string
  tag: string
  href?: string
}

export const newsItems: NewsItem[] = [
  {
    id: "01",
    date: "2025 / 05",
    title: "下吹越研究室のWebサイトをリニューアルしました",
    tag: "News",
  },
  {
    id: "02",
    date: "2025 / 01",
    title: "「五感の建築」プロジェクトの研究報告をnoteにまとめました",
    tag: "Research",
    href: "https://note.com/hosei_shimolab/n/n021b186feff0"
  },
  {
    id: "03",
    date: "2024 / 10",
    title: "各班の研究報告（江の浦測候所・鶴岡邸など）を順次公開",
    tag: "Research",
    href: "https://note.com/hosei_shimolab/n/ncf25fd75b4bd"
  },
  {
    id: "04",
    date: "2023 / 07",
    title: "ニュース&トピックス 更新のお知らせ",
    tag: "Update",
  },
]
