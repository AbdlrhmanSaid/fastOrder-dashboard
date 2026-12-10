"use client";

import AreasTable from "@/components/admin/AreasTable";
import { useAreas } from "@/hooks/useAreas";
import GlobalSkeletonLoader from "@/components/admin/GlobalSkeletonLoader";
import AreaPopUp from "@/components/admin/AreaPopUp";

export default function AreasPage() {
  const { isLoading } = useAreas();

  if (isLoading) {
    return <GlobalSkeletonLoader />;
  }

  return (
    <div className="space-y-6" dir="rtl">
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-line pb-5 md:flex-row md:items-end">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="h-[2px] w-7 bg-brand-700" />
            <p className="text-xs font-bold text-brand-700">خطوط التوصيل</p>
          </div>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-ink-900">
            إدارة مناطق التوصيل
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            تحكم في أسعار الشحن وتغطية المناطق بكفاءة.
          </p>
        </div>

        <AreaPopUp />
      </div>

      <AreasTable />
    </div>
  );
}
