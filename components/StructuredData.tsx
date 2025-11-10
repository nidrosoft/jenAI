export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://jeniferai.com/#organization",
        "name": "JeniferAI",
        "url": "https://jeniferai.com",
        "logo": {
          "@type": "ImageObject",
          "url": "https://jeniferai.com/logo.png"
        },
        "description": "AI-powered executive assistant platform that transforms EAs into strategic powerhouses",
        "sameAs": [
          "https://twitter.com/jeniferai",
          "https://linkedin.com/company/jeniferai"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://jeniferai.com/#website",
        "url": "https://jeniferai.com",
        "name": "JeniferAI",
        "description": "AI-Powered Executive Assistant Platform",
        "publisher": {
          "@id": "https://jeniferai.com/#organization"
        }
      },
      {
        "@type": "SoftwareApplication",
        "name": "JeniferAI",
        "applicationCategory": "BusinessApplication",
        "offers": {
          "@type": "AggregateOffer",
          "lowPrice": "49",
          "highPrice": "199",
          "priceCurrency": "USD",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": "49",
            "priceCurrency": "USD",
            "billingDuration": "P1M"
          }
        },
        "operatingSystem": "Web, iOS, Android",
        "description": "Comprehensive AI-powered platform for executive assistants featuring intelligent scheduling, task automation, travel coordination, and institutional knowledge capture."
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
