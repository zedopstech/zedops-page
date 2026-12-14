import type { RouteComponentProps } from "wouter";
import { useSEO } from "@/hooks/useSEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NotFound from "@/pages/not-found";
import ProductSuiteLandingTemplate from "@/components/product/ProductSuiteLandingTemplate";
import { faqJsonLd } from "@/components/shared/Faq";
import { getProductSuite, productHref, productSeo } from "@/data/productSuites";
import { pageUrl, SITE_URL } from "@/config/site";
import type { ProductSuite } from "@/types/productSuite";

/** Mirrors the SoftwareApplication + BreadcrumbList that scripts/lib/routes.mjs prerenders, plus the FAQ. */
function suiteJsonLd(suite: ProductSuite, description: string): Record<string, unknown>[] {
  const url = pageUrl(productHref(suite.id));
  return [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: suite.id === "enterprise" ? "ZedOps Enterprise" : `ZedOps ${suite.code}`,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, iOS, Android",
      description,
      url,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: pageUrl("/") },
        { "@type": "ListItem", position: 2, name: "Products", item: pageUrl("/products") },
        { "@type": "ListItem", position: 3, name: suite.code, item: url },
      ],
    },
    faqJsonLd(suite.faqs),
  ];
}

function SuitePage({ suite }: { suite: ProductSuite }) {
  // Title and description come from src/config/productRoutes.json, the same copy prerender bakes in.
  const seo = productSeo(suite.id);
  useSEO({ ...seo, jsonLd: suiteJsonLd(suite, seo.description) });
  return (
    <div className="min-h-screen overflow-x-clip bg-white text-brand-navy">
      <Navbar />
      <main id="main">
        <ProductSuiteLandingTemplate suite={suite} />
      </main>
      <Footer />
    </div>
  );
}

/** /products/:suiteId - the four suites and Enterprise. Unknown ids render the 404 page. */
export default function ProductSuitePage({ params }: RouteComponentProps<{ suiteId: string }>) {
  const suite = getProductSuite(params.suiteId);
  if (!suite) return <NotFound />;
  return <SuitePage suite={suite} />;
}
