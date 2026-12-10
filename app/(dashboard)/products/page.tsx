"use client";

import ProductsGrid from "@/components/admin/ProductsGrid";
import ProductsPopUp from "@/components/admin/ProductsPopUp";
import { useProducts } from "@/hooks/useProducts";
import GlobalSkeletonLoader from "@/components/admin/GlobalSkeletonLoader";

export default function ProductsPage() {
  const { isLoading } = useProducts();

  if (isLoading) {
    return <GlobalSkeletonLoader />;
  }

  return (
    <div className="space-y-6" dir="rtl">
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-line pb-5 md:flex-row md:items-end">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="h-[2px] w-7 bg-brand-700" />
            <p className="text-xs font-bold text-brand-700">رف المنتجات</p>
          </div>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-ink-900">
            إدارة المنتجات
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            أضف، عدل، وتحكم في منتجات المتجر.
          </p>
        </div>
        <ProductsPopUp />
      </div>

      <ProductsGrid />
    </div>
  );
}
