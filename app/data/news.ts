export interface NewsItem {
  id: string
  date: string
  title: string
  tag: string
  href?: string
}

export const newsItems: NewsItem[] = [
  {
    id: "05",
    date: "2025 / 05",
    title: "The Gateプロジェクト ー2025年度研究報告を公開しました",
    tag: "Research",
    href: "https://note.com/hosei_shimolab/n/n671f9cf978a6"
  },
  {
    id: "06",
    date: "2025 / 04",
    title: "2025年度研究報告 はじめに を公開しました",
    tag: "Research",
    href: "https://note.com/hosei_shimolab/n/n5b8e7b58685f"
  },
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
