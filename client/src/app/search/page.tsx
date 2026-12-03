// src/app/search/page.tsx
import ContentPadding from "@/components/layout/content-padding/content-padding";
import Footer from "@/components/layout/footer/footer";
import ProductsColumn from "@/components/product/column/products-column";
import { searchProdcuts } from "@/lib/data/products";
import { formatNumber } from "@/lib/utils/format-number";
import { Suspense } from "react";

type SearchParams = Promise<{ q?: string }>;

export default function Page({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Results searchParams={searchParams} />
    </Suspense>
  );
}

async function Results({ searchParams }: { searchParams: SearchParams }) {
  const { q } = await searchParams;
  const products = q ? await searchProdcuts(q) : [];

  return (
    <>
      <ContentPadding>
        {!!products.length ? (
          <>
            <p>{formatNumber(products.length)} محصول پیدا شد</p>

            <ProductsColumn products={products} />
          </>
        ) : (
          <p>محصولی برای &quot;{q}&quot; یافت نشد</p>
        )}
      </ContentPadding>
      <Footer />
    </>
  );
}
