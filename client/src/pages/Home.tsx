import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

/**
 * Tea Pairing Guide - スコーンやクッキーに合う紅茶
 * 
 * Design Philosophy: Elegant British
 * - Warm color palette (brown, gold, cream)
 * - Serif typography for sophistication
 * - Generous whitespace and elegant layout
 * - Focus on product showcase and affiliate links
 */

const TeaProducts = [
  {
    id: 1,
    name: "KUSMI TEA - エクスクルーシブ ブレンド",
    description: "150年以上の歴史を持つフランスの老舗ティーメゾン。伝統的なエクスクルーシブ ブレンドは、スコーンのクロテッドクリームやジャムの甘みと見事に調和します。",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663639395186/QDmo7FLXeky9kvPp25ft3s/kusmi-tea-featured-QXZnMgs2KJEPHXyvfub6Qn.webp",
    link: "https://px.a8.net/svt/ejp?a8mat=4B3LMT+BQPSAA+3XE0+5ZU2A",
    buttonText: "詳細を見る",
    category: "プレミアム紅茶"
  },
  {
    id: 2,
    name: "雅紅茶 - ミルクティー専用",
    description: "ミルクティーのために生まれた紅茶。濃厚なコクと香りが、ミルクを加えることでより一層引き立ち、クッキーのバター感とも最高の相性を見せます。",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663639395186/QDmo7FLXeky9kvPp25ft3s/milk-tea-moment-auTMpbXYWrrh7F3JyPQhTb.webp",
    link: "https://px.a8.net/svt/ejp?a8mat=4B3LMT+BOC1V6+5VKE+5YZ76",
    buttonText: "ミルクティーにあう【雅紅茶】をチェック",
    category: "ミルクティー向け"
  },
  {
    id: 3,
    name: "KINEEL - 京菓子とのペアリング",
    description: "京菓子處「鼓月」がプロデュースする洋菓子ブランド。繊細な味わいで紅茶とのペアリングにぴったりです。ギフトにも最適。",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663639395186/QDmo7FLXeky9kvPp25ft3s/cookies-tea-pairing-mTqcVjoSVMVLyrPhCtuQNW.webp",
    link: "https://px.a8.net/svt/ejp?a8mat=4B3LMS+383JQQ+4LJ6+HY06A",
    buttonText: "KINEELオンラインショップはこちら",
    category: "スイーツ"
  }
];

const TeaVarieties = [
  {
    name: "アッサム",
    profile: "濃厚で力強い味わい。スコーンのバター感と相性抜群。",
    pairing: "スコーン、ショートブレッド",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663639395186/QDmo7FLXeky9kvPp25ft3s/assam-tea-FqAc4evsQwDSMsp8HsVY8R.webp",
    origin: "インド（アッサム地方）",
    flavor: "モルティ、蜂蜜、ココア",
    harvest: "通年（1番茶が最高級）"
  },
  {
    name: "ダージリン",
    profile: "繊細で花のような香り。軽めのクッキーに最適。",
    pairing: "マカロン、フィンガーサンドイッチ",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663639395186/QDmo7FLXeky9kvPp25ft3s/darjeeling-tea-4g5ScFNkZseE6v3pPVE6Ej.webp",
    origin: "インド（ダージリン地方）",
    flavor: "マスカット、花、フルーティ",
    harvest: "春（ファーストフラッシュが最高級）"
  },
  {
    name: "アールグレイ",
    profile: "ベルガモットの爽やかさ。甘いお菓子とバランス。",
    pairing: "チョコレートクッキー、タルト",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663639395186/QDmo7FLXeky9kvPp25ft3s/earl-grey-tea-32UFABh3pm9csjBiSakqm4.webp",
    origin: "イギリス（ブレンド）",
    flavor: "ベルガモット、シトラス、華やか",
    harvest: "ブレンド紅茶"
  },
  {
    name: "セイロン",
    profile: "バランスの取れた深い味わい。万能型。",
    pairing: "様々なお菓子に対応",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663639395186/QDmo7FLXeky9kvPp25ft3s/ceylon-tea-baDieo7EHCZttv4cAdmXbF.webp",
    origin: "スリランカ",
    flavor: "スパイス、ココア、深い香り",
    harvest: "通年（高地産が最高級）"
  }
];

const TeaBrewing = [
  {
    step: 1,
    title: "ティーポットを温める",
    description: "熱湯をティーポットに注ぎ、30秒ほど温めてから捨てます。これにより紅茶の香りと味わいが引き出されやすくなります。"
  },
  {
    step: 2,
    title: "紅茶を入れる",
    description: "温めたティーポットに茶葉を入れます。目安は1人分（カップ1杯）につき小さじ1杯の紅茶。好みに応じて調整してください。"
  },
  {
    step: 3,
    title: "熱湯を注ぐ",
    description: "沸騰したての熱湯をティーポットに注ぎます。紅茶の種類によって異なりますが、一般的には95～100℃の熱湯が最適です。"
  },
  {
    step: 4,
    title: "蒸らす",
    description: "ティーポットに蓋をして、3～5分間蒸らします。紅茶の種類によって異なります。アッサムは4～5分、ダージリンは3～4分が目安です。"
  },
  {
    step: 5,
    title: "カップに注ぐ",
    description: "ティーポットからカップに注ぎます。最後の一滴まで注ぎ切ることで、濃さが均等になります。"
  },
  {
    step: 6,
    title: "楽しむ",
    description: "温かいうちに召し上がってください。ミルクやはちみつを加えてもよく、スコーンやクッキーと一緒に楽しむのが最高です。"
  }
];

const TeaTrivia = [
  {
    title: "紅茶の歴史",
    content: "紅茶は17世紀にポルトガルからイギリスへ伝わり、18世紀にはイギリス上流階級の間で大流行しました。ティータイムの文化はこの時代に生まれたのです。"
  },
  {
    title: "ティーバッグの誕生",
    content: "ティーバッグは1908年にアメリカで誕生しました。当初は絹でできた小さな袋に紅茶を詰めたもので、今日のティーバッグの原型となりました。"
  },
  {
    title: "紅茶の健康効果",
    content: "紅茶に含まれるポリフェノールには抗酸化作用があり、心臓病やがんの予防に効果があるとされています。また、カフェインは集中力を高めるのに役立ちます。"
  },
  {
    title: "ティータイムの種類",
    content: "イギリスには複数のティータイムがあります。アフタヌーンティー（午後3時）、ハイティー（夕方5時）、サパータイム（夜8時）など、時間帯によって異なります。"
  },
  {
    title: "紅茶の色の秘密",
    content: "紅茶の色は酸化度によって決まります。完全に酸化した紅茶は深い赤褐色になり、これが紅茶の特徴的な色です。緑茶は酸化が少ないため、緑色なのです。"
  },
  {
    title: "世界の紅茶消費量",
    content: "世界で最も紅茶を消費する国はトルコで、次にイギリス、インドが続きます。イギリス人は1人当たり年間2.2kgの紅茶を消費するとされています。"
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-lg">
        <nav className="container py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">紅茶ペアリングガイド</h1>
            <p className="text-sm md:text-base opacity-90">スコーン・クッキーに合う紅茶の選び方</p>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage: "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663639395186/QDmo7FLXeky9kvPp25ft3s/hero-tea-scones-kxTohvk9gaLk2gHkGDdh2C.webp')"
          }}
        />
        <div className="relative container py-20 md:py-32">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
              スコーンとクッキーに合う<br />最高の紅茶を見つけよう
            </h2>
            <p className="text-lg md:text-xl text-foreground/80 mb-8 leading-relaxed">
              イギリスの伝統的なティータイムに欠かせないスコーンやクッキー。その素朴で豊かな味わいを最大限に引き立てるのは、やはり選び抜かれた一杯の紅茶です。小麦の香ばしさやバターの風味に寄り添い、口の中をさっぱりとさせてくれる紅茶は、お菓子の美味しさを何倍にも膨らませてくれます。
            </p>
          </div>
        </div>
      </section>

      {/* Tea Varieties Section */}
      <section className="container py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-primary">
          紅茶の種類別ガイド - アッサム・ダージリン・アールグレイ・セイロン
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TeaVarieties.map((tea, idx) => (
            <Card key={idx} className="overflow-hidden bg-white border-2 border-secondary/30 hover:border-secondary/60 transition-colors">
              <div className="aspect-square overflow-hidden">
                <img 
                  src={tea.image}
                  alt={tea.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-primary mb-3">{tea.name}</h3>
                <p className="text-foreground/80 mb-4">{tea.profile}</p>
                <div className="space-y-3 mb-4">
                  <div className="text-sm">
                    <p className="font-semibold text-secondary">原産地</p>
                    <p className="text-foreground/70">{tea.origin}</p>
                  </div>
                  <div className="text-sm">
                    <p className="font-semibold text-secondary">風味</p>
                    <p className="text-foreground/70">{tea.flavor}</p>
                  </div>
                  <div className="text-sm">
                    <p className="font-semibold text-secondary">収穫時期</p>
                    <p className="text-foreground/70">{tea.harvest}</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-secondary/20">
                  <p className="text-sm font-semibold text-secondary mb-1">おすすめペアリング</p>
                  <p className="text-foreground/70">{tea.pairing}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Tea Brewing Guide Section */}
      <section className="bg-secondary/5 py-16 md:py-24">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-primary">
            紅茶の完璧な淹れ方 - ステップバイステップガイド
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TeaBrewing.map((step) => (
              <Card key={step.step} className="p-6 bg-white border-2 border-secondary/30">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg">
                    {step.step}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-primary mb-2">{step.title}</h3>
                    <p className="text-foreground/80 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="container py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-primary">
          おすすめの紅茶商品 - KUSMI TEA・雅紅茶・KINEEL
        </h2>
        <div className="space-y-16">
          {TeaProducts.map((product) => (
            <div key={product.id} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              {/* Image */}
              <div className="order-2 md:order-1">
                <img 
                  src={product.image}
                  alt={product.name}
                  className="w-full rounded-lg shadow-lg object-cover aspect-video"
                />
              </div>

              {/* Content */}
              <div className="order-1 md:order-2">
                <div className="inline-block px-3 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-semibold mb-4">
                  {product.category}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-primary mb-4">
                  {product.name}
                </h3>
                <p className="text-foreground/80 leading-relaxed mb-8">
                  {product.description}
                </p>
                <a 
                  href={product.link}
                  rel="nofollow"
                  target="_blank"
                >
                  <Button 
                    size="lg"
                    className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-base"
                  >
                    {product.buttonText}
                  </Button>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tea Pairing Tips Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            紅茶選びのコツ - スコーン・クッキーとの相性を高める方法
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-primary/20 border border-primary-foreground/30 p-6">
              <div className="text-3xl font-bold mb-4 text-secondary">01</div>
              <h3 className="text-xl font-bold mb-3">お菓子の種類で選ぶ</h3>
              <p className="text-primary-foreground/90">
                バターが豊富なお菓子には濃厚な紅茶を。軽めのお菓子には繊細な香りの紅茶がおすすめです。
              </p>
            </Card>
            <Card className="bg-primary/20 border border-primary-foreground/30 p-6">
              <div className="text-3xl font-bold mb-4 text-secondary">02</div>
              <h3 className="text-xl font-bold mb-3">温度と抽出時間</h3>
              <p className="text-primary-foreground/90">
                紅茶の香りと味わいを最大限に引き出すには、適切な温度と抽出時間が重要です。
              </p>
            </Card>
            <Card className="bg-primary/20 border border-primary-foreground/30 p-6">
              <div className="text-3xl font-bold mb-4 text-secondary">03</div>
              <h3 className="text-xl font-bold mb-3">ミルクの有無</h3>
              <p className="text-primary-foreground/90">
                ストレートティーとミルクティーでは、おすすめの紅茶が異なります。好みに合わせて選びましょう。
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Tea Trivia Section */}
      <section className="container py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-primary">
          紅茶の豆知識 - ワクワクする紅茶の世界
        </h2>
        <Tabs defaultValue="trivia-0" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-6 mb-8">
            {TeaTrivia.map((trivia, idx) => (
              <TabsTrigger key={idx} value={`trivia-${idx}`} className="text-xs md:text-sm">
                {trivia.title}
              </TabsTrigger>
            ))}
          </TabsList>
          {TeaTrivia.map((trivia, idx) => (
            <TabsContent key={idx} value={`trivia-${idx}`}>
              <Card className="p-8 bg-white border-2 border-secondary/30">
                <h3 className="text-2xl font-bold text-primary mb-4">{trivia.title}</h3>
                <p className="text-lg text-foreground/80 leading-relaxed">{trivia.content}</p>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </section>

      {/* CTA Section */}
      <section className="container py-16 md:py-24">
        <div className="bg-secondary/10 border-2 border-secondary rounded-lg p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            スコーン・クッキーに合う紅茶で特別なティータイムを
          </h2>
          <p className="text-lg text-foreground/80 mb-8 max-w-2xl mx-auto">
            お気に入りの紅茶を見つけることは、日々のティータイムを特別な儀式へと変えてくれます。スコーンのしっとりとした食感や、クッキーのサクサク感に合わせて、その日の気分で紅茶を選んでみてはいかがでしょうか。
          </p>
          <a 
            href="https://px.a8.net/svt/ejp?a8mat=4B3LMT+BQPSAA+3XE0+5ZU2A"
            rel="nofollow"
            target="_blank"
          >
            <Button 
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base"
            >
              今すぐ紅茶を探す
            </Button>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-lg mb-4">紅茶ペアリングガイド</h4>
              <p className="text-primary-foreground/80">
                スコーン・クッキーに合う紅茶の選び方と商品紹介。アッサム、ダージリン、アールグレイなど、最高のペアリングを見つけよう。
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">カテゴリー</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li><a href="#" className="hover:text-secondary transition">プレミアム紅茶</a></li>
                <li><a href="#" className="hover:text-secondary transition">ミルクティー向け</a></li>
                <li><a href="#" className="hover:text-secondary transition">スイーツ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">情報</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li><a href="#" className="hover:text-secondary transition">プライバシーポリシー</a></li>
                <li><a href="#" className="hover:text-secondary transition">お問い合わせ</a></li>
                <li><a href="#" className="hover:text-secondary transition">免責事項</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 pt-8 text-center text-primary-foreground/70">
            <p>&copy; 2026 紅茶ペアリングガイド. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
