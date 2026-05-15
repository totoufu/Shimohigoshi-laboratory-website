export interface Research {
  id: string
  title: string
  year: string
  category: string
  location: string
  collaborators: string
  description: string
  image: string
  content: string[]
  images: string[]
}

export const researchItems: Research[] = [
  {
    id: "01",
    title: "五感の建築",
    year: "2024",
    category: "Research",
    location: "-",
    collaborators: "下吹越研究室",
    description:
      "2024年の1年間を通して行った「五感の建築」プロジェクト。緊張と緩和、光のコントラスト、設計者と観測者など多角的な視点から建築空間における五感の体験を探求しました。",
    image: "/images/五感の建築-1024x538.jpg",
    content: [
      "2024年の1年間を通して行った、「五感の建築」プロジェクトの研究報告をnoteにまとめました。",
      "研究の概要については、「はじめに」を参照し、各班の報告については、以下のリンクからご参照ください。",
      "",
      "はじめに: https://note.com/hosei_shimolab/n/n021b186feff0",
      "報告1：緊張と緩和 https://note.com/hosei_shimolab/n/ncf25fd75b4bd",
      "報告2：光のコントラストが呼び覚ます五感 https://note.com/hosei_shimolab/n/n717808b055ee",
      "報告3：設計者と観測者 -江の浦測候所を対象として- https://note.com/hosei_shimolab/n/ncf25fd75b4bd"
    ],
    images: []
  },
  {
    id: "02",
    title: "鎌倉のささいなふるまいの気づきを記録する",
    year: "2023",
    category: "Research",
    location: "鎌倉市",
    collaborators: "下吹越研究室",
    description:
      "鎌倉を横断する滑川を軸に、住宅から滲み出るふるまいが都市の中でどう変化しているのかを調査・分析し、鎌倉の都市構造を読み解くプロジェクトです。",
    image: "/images/research_wps-1.png",
    content: [
      "このプロジェクトでは山と海に囲まれた特徴的な都市「鎌倉」を舞台に鎌倉を横断するように通る滑川を軸に山から海にかけて住宅から滲み出るふるまいが都市の中でどのように変化しているのかを調査・分析しました。鎌倉の住宅の表に出るふるまいにはその土地ならではの個性が現れています。それらのふるまい一つ一つを写真によって切り取り、山から海にかけてエリアを分割していきながら段階的に各エリアの個性を整理していくことによって鎌倉の都市構造を読み解くことを目指しています。",
      "研究背景",
      "2022年の初めに鎌倉でセルフビルドのガレージを制作するプロジェクトを行なっていました。そのプロジェクトの間は鎌倉で過ごす日々が毎日のように続き、昼ごはんまでの道のりや宿への帰り道の途中など鎌倉を練り歩く生活から、私たちは住宅の表に出てくる住まいのふるまいに鎌倉という都市の面白さに気がつきました。",
      "海から山にかけての鎌倉の様相の変遷を明らかにし、鎌倉の生活の中で感じた多種多様で非日常な振る舞いに規則性を見出すことによって鎌倉の都市構造を読み解いていきました。",
      "まとめ",
      "鎌倉の住宅の表に出ているふるまいをリサーチしていくことによって同じ鎌倉という都市でも山から海にかけて段階的に見ていったとき、各エリアによって住宅でのふるまいが異なっていることがわかりました。これらを踏まえて都市構造を読み解いていく上で、都市の特徴を俯瞰的な目で語ることはできず、住宅の表に表出する「ささやかなふるまい」のようなスケールダウンしたリサーチから都市の特徴が垣間見えることに気付かされた（担当：竹山周作、辺士名泰、光井亮二）。"
    ],
    images: [
      "/images/wps-7-2.png",
      "/images/wps-7-3.png",
      "/images/wps-7-4.png",
      "/images/wps-7-5.png",
      "/images/wps-7-6-1024x525.png",
      "/images/wps-7-7.png",
      "/images/wps-7-8.png",
      "/images/wps-7-9-964x1024.png",
      "/images/wps-7-10-1-725x1024.png",
      "/images/wps-7-10-2-725x1024.png",
      "/images/wps-7-11-1-1024x498.png",
      "/images/wps-7-12-1024x498.png",
      "/images/wps-7-13-1024x498.png",
      "/images/wps-7-14-1024x498.png",
      "/images/wps-7-1-1024x925.png"
    ]
  },
  {
    id: "03",
    title: "ルイス・カーン「フィッシャー邸」研究",
    year: "2020",
    category: "Research",
    location: "-",
    collaborators: "下吹越研究室",
    description:
      "建築家の作品や図面などの資料を詳細にリサーチし、設計思想を読み解きます。2020年にはコロナ禍を契機に、これからの家のあり方を探るべく「フィッシャー邸」の映像作品を制作しました。",
    image: "/images/research_architects-1.png",
    content: [
      "2020年、コロナ禍により外出自粛が続く中、私たちはこれから求められる家がどうあるべきか、ルイス・カーンの思想にヒントを求め、本や図面を読み解いていきました。",
      "その中で、カーンの代表作の1つであるフィッシャー邸を映像作品にしました。",
      "フィッシャー邸から感じたものが家を再び見直すきっかけになることを願っています。"
    ],
    images: [
      "/images/l09-1024x576.jpg"
    ]
  },
  {
    id: "04",
    title: "六角鬼丈「クレバスの家」調査研究",
    year: "2014",
    category: "Research",
    location: "-",
    collaborators: "下吹越研究室",
    description:
      "新建築住宅特集企画からの依頼により、六角鬼丈氏の自邸『クレバスの家』を調査研究しました。クレバスがもたらす光のグラデーションを中心に分析を行っています。",
    image: "/images/research_architects-4.png",
    content: [
      "新建築住宅特集企画「建築家の自邸から学ぶ」からの依頼により、六角鬼丈氏の自邸『クレバスの家』を調査研究する機会を得ました。成果報告は「住宅特集2014年3-4月号」に掲載されました。",
      "クレバスがもたらす光のグラデーション"
    ],
    images: [
      "/images/クレバスの家-1-1024x688.png",
      "/images/クレバスの家-2-1024x688.png"
    ]
  },
  {
    id: "05",
    title: "フランスゼミ旅行",
    year: "-",
    category: "Research",
    location: "フランス",
    collaborators: "下吹越研究室",
    description:
      "フランスの近現代建築を巡るゼミ旅行。ル・コルビュジエをはじめとする建築家たちの作品を実際に体験し、空間と光の関係を身体で学ぶフィールドワークです。",
    image: "/images/hero-01.jpg",
    content: [
      "フランスの近現代建築を巡るゼミ旅行。",
      "ル・コルビュジエをはじめとする建築家たちの作品を実際に体験し、空間と光の関係を身体で学ぶフィールドワークを行いました。"
    ],
    images: []
  }
]
