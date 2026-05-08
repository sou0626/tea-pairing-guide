/**
 * StructuredData Component
 * Schema.org形式の構造化データをHTMLヘッドに注入
 * 検索結果でのリッチスニペット表示を実現
 */

export function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "紅茶ペアリングガイド",
    "url": "https://tea-pairing-guide.manus.space",
    "logo": "https://tea-pairing-guide.manus.space/logo.png",
    "description": "スコーン・クッキーに合う紅茶の選び方と商品紹介ガイド。アッサム、ダージリン、アールグレイ、セイロンなど、最高のペアリングを見つけよう。",
    "sameAs": [
      "https://github.com/sou0626/tea-pairing-guide"
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "紅茶ペアリングガイド",
    "url": "https://tea-pairing-guide.manus.space",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://tea-pairing-guide.manus.space?search={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  };

  const mainArticleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "スコーンとクッキーに合う紅茶ペアリングガイド",
    "description": "スコーン・クッキーに合う紅茶の選び方。アッサム、ダージリン、アールグレイ、セイロンなど、紅茶の種類別ガイドと商品紹介。",
    "image": "https://d2xsxph8kpxj0f.cloudfront.net/310519663639395186/QDmo7FLXeky9kvPp25ft3s/hero-tea-scones-kxTohvk9gaLk2gHkGDdh2C.webp",
    "author": {
      "@type": "Organization",
      "name": "紅茶ペアリングガイド"
    },
    "publisher": {
      "@type": "Organization",
      "name": "紅茶ペアリングガイド",
      "logo": {
        "@type": "ImageObject",
        "url": "https://tea-pairing-guide.manus.space/logo.png"
      }
    },
    "datePublished": "2026-05-08",
    "dateModified": "2026-05-08"
  };

  const productSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "KUSMI TEA - エクスクルーシブ ブレンド",
      "description": "150年以上の歴史を持つフランスの老舗ティーメゾン。伝統的なエクスクルーシブ ブレンドは、スコーンのクロテッドクリームやジャムの甘みと見事に調和します。",
      "image": "https://d2xsxph8kpxj0f.cloudfront.net/310519663639395186/QDmo7FLXeky9kvPp25ft3s/kusmi-tea-featured-QXZnMgs2KJEPHXyvfub6Qn.webp",
      "brand": {
        "@type": "Brand",
        "name": "KUSMI TEA"
      },
      "offers": {
        "@type": "Offer",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B3LMT+BQPSAA+3XE0+5ZU2A",
        "priceCurrency": "JPY",
        "availability": "https://schema.org/InStock"
      },
      "category": "プレミアム紅茶"
    },
    {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "雅紅茶 - ミルクティー専用",
      "description": "ミルクティーのために生まれた紅茶。濃厚なコクと香りが、ミルクを加えることでより一層引き立ち、クッキーのバター感とも最高の相性を見せます。",
      "image": "https://d2xsxph8kpxj0f.cloudfront.net/310519663639395186/QDmo7FLXeky9kvPp25ft3s/milk-tea-moment-auTMpbXYWrrh7F3JyPQhTb.webp",
      "brand": {
        "@type": "Brand",
        "name": "雅紅茶"
      },
      "offers": {
        "@type": "Offer",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B3LMT+BOC1V6+5VKE+5YZ76",
        "priceCurrency": "JPY",
        "availability": "https://schema.org/InStock"
      },
      "category": "ミルクティー向け"
    },
    {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "KINEEL - 京菓子とのペアリング",
      "description": "京菓子處「鼓月」がプロデュースする洋菓子ブランド。繊細な味わいで紅茶とのペアリングにぴったりです。ギフトにも最適。",
      "image": "https://d2xsxph8kpxj0f.cloudfront.net/310519663639395186/QDmo7FLXeky9kvPp25ft3s/cookies-tea-pairing-mTqcVjoSVMVLyrPhCtuQNW.webp",
      "brand": {
        "@type": "Brand",
        "name": "KINEEL"
      },
      "offers": {
        "@type": "Offer",
        "url": "https://px.a8.net/svt/ejp?a8mat=4B3LMS+383JQQ+4LJ6+HY06A",
        "priceCurrency": "JPY",
        "availability": "https://schema.org/InStock"
      },
      "category": "スイーツ"
    }
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "スコーンに合う紅茶は何ですか？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "濃厚で力強い味わいのアッサムがおすすめです。スコーンのバター感と相性抜群です。"
        }
      },
      {
        "@type": "Question",
        "name": "ミルクティーに合うクッキーは何ですか？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "雅紅茶はミルクティーのために生まれた紅茶で、濃厚なコクと香りがミルクを加えることでより一層引き立ちます。"
        }
      },
      {
        "@type": "Question",
        "name": "紅茶の選び方のコツは何ですか？",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "お菓子の種類で選ぶ、温度と抽出時間に注意する、ミルクの有無で選ぶという3つのコツがあります。"
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(mainArticleSchema) }}
      />
      {productSchemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
