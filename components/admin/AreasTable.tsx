"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { useAreas } from "@/hooks/useAreas";
import { Trash2, MapPin, Truck } from "lucide-react";
import EditAreaPopUp from "./EditAreaPopUp";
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

const AreasTable = () => {
  const { areas, deleteArea } = useAreas();

  return (
    <div className="ticket overflow-hidden" dir="rtl">
      <Table>
        <TableHeader className="border-b border-line bg-paper-deep">
          <TableRow className="border-line hover:bg-transparent">
            <TableHead className="text-right font-bold text-ink-600">المنطقة</TableHead>
            <TableHead className="text-right font-bold text-ink-600">سعر التوصيل</TableHead>
            <TableHead className="text-center font-bold text-ink-600">الإجراءات</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {areas?.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={3}
                className="h-24 text-center text-ink-500"
              >
                لا توجد مناطق مضافة حالياً.
              </TableCell>
            </TableRow>
          ) : (
            areas?.map((area: any) => (
              <TableRow
                key={area._id}
                className="group border-line transition-colors hover:bg-paper"
              >
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2 font-bold text-ink-900">
                    <MapPin className="h-4 w-4 text-ink-400" />
                    {area.name}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="num inline-flex items-center gap-1.5 rounded-[3px] border border-brand-200 bg-brand-50 px-2.5 py-1 text-sm font-bold text-brand-700">
                    <Truck className="h-4 w-4" />
                    {area.deliveryPrice} ج.م
                  </div>
                </TableCell>
                <TableCell className="text-center">
                  <div className="flex justify-center gap-2">
                    {/* تعديل المنطقة */}
                    <EditAreaPopUp area={area} />

                    {/* حذف المنطقة */}
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-9 w-9 rounded-[3px] border-transparent bg-transparent p-0 text-ink-400 transition-colors hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent className="rounded-[4px] border-line bg-surface" dir="rtl">
                        <AlertDialogHeader>
                          <AlertDialogTitle className="text-right font-display text-ink-900">
                            تأكيد حذف المنطقة
                          </AlertDialogTitle>
                          <AlertDialogDescription className="text-right text-ink-500">
                            هل أنت متأكد من حذف منطقة "{area.name}"؟ سيؤثر هذا
                            على خيارات التوصيل المتاحة للعملاء.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter className="flex-row-reverse gap-2">
                          <AlertDialogAction
                            onClick={() => deleteArea(area._id)}
                            className="rounded-[3px] border border-brand-800 bg-brand-700 font-bold text-white hover:bg-brand-800"
                          >
                            تأكيد الحذف
                          </AlertDialogAction>
                          <AlertDialogCancel className="rounded-[3px] border-line bg-surface text-ink-700 hover:bg-paper">إلغاء</AlertDialogCancel>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AreasTable;
