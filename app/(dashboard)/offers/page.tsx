"use client";
import { useOffers } from "@/hooks/useOffers";
import OfferPopUp from "@/components/admin/OfferPopUp";
import EditOfferPopUp from "@/components/admin/EditOfferPopUp"; // استيراد بوب-أب التعديل
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2, Tag, Gift } from "lucide-react";
import GlobalSkeletonLoader from "@/components/admin/GlobalSkeletonLoader";
import { ViewTransition } from "react";
import Image from "next/image";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function OffersPage() {
  const { offers, isLoading, deleteOffer } = useOffers();

  if (isLoading) return <GlobalSkeletonLoader />;

  return (
    <div className="space-y-8 animate-in fade-in duration-700" dir="rtl">
      {/* الرأس - Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 md:flex-row md:items-end">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="h-[2px] w-7 bg-brand-700" />
            <p className="text-xs font-bold text-brand-700">عروض الموسم</p>
          </div>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-ink-900">
            إدارة العروض
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            تحكم في العروض الترويجية والخصومات الحالية لمتجر طيور أبو عبده الزغوي.
          </p>
        </div>
        <OfferPopUp />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <ViewTransition name="offers-list" default="none" enter="fade-in" exit="fade-out">
            {offers?.map((offer: any) => (
              <Card
                key={offer._id}
                className="group ticket ticket-hover overflow-hidden py-0"
              >
                <div className="flex flex-col md:flex-row h-full min-h-[220px]">
                  {/* قسم الصورة - Left Side */}
                  <div className="relative w-full md:w-2/5 h-56 md:h-auto overflow-hidden">
                    <Image
                      src={offer.image}
                      alt={offer.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute right-3 top-3">
                      <span className="stamp border-brand-700 bg-surface text-brand-700">
                        <Tag className="h-3.5 w-3.5" /> عرض خاص
                      </span>
                    </div>
                  </div>

                  {/* قسم التفاصيل - Right Side */}
                  <CardContent className="flex-1 p-6 flex flex-col justify-between relative z-10">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="line-clamp-1 font-display text-xl font-bold tracking-tight text-ink-900">
                          {offer.title}
                        </h3>

                        {/* ديالوج الحذف */}
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 rounded-[3px] text-ink-400 transition-colors hover:bg-brand-50 hover:text-brand-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent className="text-right bg-white border-slate-200 text-slate-900" dir="rtl">
                            <AlertDialogHeader>
                              <AlertDialogTitle className="text-right text-slate-900">
                                حذف العرض نهائياً؟
                              </AlertDialogTitle>
                              <AlertDialogDescription className="text-right text-slate-500">
                                هل أنت متأكد من حذف "{offer.title}"؟ لا يمكن
                                التراجع عن هذا الإجراء.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter className="flex gap-2 mt-4 justify-start flex-row-reverse">
                              <AlertDialogAction
                                onClick={() => deleteOffer(offer._id)}
                                className="bg-red-600 hover:bg-red-700 font-bold text-white border-0 shadow-sm"
                              >
                                تأكيد الحذف
                              </AlertDialogAction>
                              <AlertDialogCancel className="bg-white border-slate-200 text-slate-700 hover:bg-slate-50">
                                إلغاء
                              </AlertDialogCancel>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>

                      <p className="line-clamp-2 text-sm leading-relaxed text-ink-500">
                        {offer.description}
                      </p>

                      {/* الأصناف المتضمنة */}
                      {offer.includedItems?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {offer.includedItems.map((item: any, idx: number) => (
                            <span
                              key={idx}
                              className="rounded-[3px] border border-line bg-paper px-2.5 py-1 text-[11px] font-semibold text-ink-700"
                            >
                              {item.name || item}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-dashed border-line pt-5">
                      <div className="flex flex-col">
                        <span className="num font-display text-[28px] font-bold leading-none tracking-tight text-ink-900">
                          {offer.price}
                          <span className="mr-1.5 text-xs font-bold text-ink-400">
                            ج.م
                          </span>
                        </span>
                      </div>

                      {/* استدعاء بوب-أب التعديل وتمرير بيانات العرض الحالي */}
                      <EditOfferPopUp offer={offer} />
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </ViewTransition>
        </div>

      {offers?.length === 0 && !isLoading && (
        <div className="ticket mx-auto max-w-xl p-12 text-center">
          <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-[4px] border border-line bg-paper">
            <Gift className="h-7 w-7 text-ink-400" strokeWidth={1.5} />
          </div>
          <h2 className="font-display text-xl font-bold tracking-tight text-ink-900">
            قائمة العروض فارغة
          </h2>
          <p className="mx-auto mt-2 max-w-xs text-sm text-ink-500">
            لم تقم بإضافة أي عروض بعد. اضغط على زر "إضافة عرض جديد" للبدء.
          </p>
        </div>
      )}
    </div>
  );
}
