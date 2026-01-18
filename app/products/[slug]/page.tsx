

import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { products } from "@/data/products";
import { slicerConfigs } from "@/data/slicer-configs";
import { cfPetgEngineeringSpecs } from "@/data/engineering-specs";
import { fieldReports, visualDocs } from "@/data/reviews";
import ProductGallery from "@/components/products/product-gallery";
import ProductDetails from "@/components/products/product-details";
import SlicerConfig from "@/components/products/slicer-config";
import EngineeringProfile from "@/components/products/engineering-profile";
import FieldReports from "@/components/products/field-reports";
import Navbar from "@/components/layout/navbar";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const slicerConfig = slicerConfigs[product.slug];
  const engineeringSpecs = cfPetgEngineeringSpecs;
  const productFieldReports = fieldReports.filter(report => report.material === product.name);
  const aggregateScore = productFieldReports.length > 0
    ? productFieldReports.reduce((acc, report) => acc + report.rating, 0) / productFieldReports.length
    : 0;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb Navigation */}
      <Navbar />
      <nav className="flex items-center gap-2 mb-8 text-sm text-slate-500 dark:text-slate-400">
        <Link href="/" className="hover:text-primary transition-colors">
          Home
        </Link>
        <ChevronRight className="w-4 h-4" />
        <Link href="/materials" className="hover:text-primary transition-colors">
          Filaments
        </Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-slate-900 dark:text-white font-medium">
          {product.name}
        </span>
      </nav>

      {/* Product Gallery and Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
        <div className="lg:col-span-7">
          <ProductGallery images={product.images} productName={product.name} />
        </div>
        <div className="lg:col-span-5">
          <ProductDetails product={product} />
        </div>
      </div>

      {/* Slicer Configuration */}
      <section className="mt-24 mb-24">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold uppercase tracking-widest text-primary mb-2">
            Slicer Configuration
          </h2>
          <p className="text-slate-500">
            Recommended starting settings for optimal print results.
          </p>
        </div>
        {slicerConfig && <SlicerConfig config={slicerConfig} />}
      </section>

      {/* Engineering Profile */}
      <section className="mt-24 mb-24">
        <EngineeringProfile specs={engineeringSpecs} />
      </section>

      {/* Community Field Reports */}
      <FieldReports
        reports={productFieldReports}
        visualDocs={visualDocs}
        aggregateScore={aggregateScore}
        totalReports={productFieldReports.length}
      />
    </main>
  );
}
