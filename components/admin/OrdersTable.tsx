"use client";
import { useOrders } from "@/hooks/useOrders";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import OrderDetailsPopUp from "./OrderDetailsPopUp";

const statusConfig: any = {
  معلق: { color: "bg-yellow-100 text-yellow-700", label: "معلق" },
  "بانتظار تأكيد العميل": {
    color: "bg-orange-100 text-orange-700",
    label: "بانتظار تأكيد العميل",
  },
  "يتم التحضير": { color: "bg-blue-100 text-blue-700", label: "يتم التحضير" },
  "خرج للتوصيل": { color: "bg-purple-100 text-purple-700", label: "خرج للتوصيل" },
  وصل: { color: "bg-green-100 text-green-700", label: "وصل" },
  ملغي: { color: "bg-red-100 text-red-700", label: "ملغي" },
};

export default function OrdersTable() {
  const { orders, isLoading } = useOrders();

  if (isLoading)
    return <div className="p-10 text-center">جاري تحميل الطلبات...</div>;

  return (
    <div className="ticket overflow-hidden" dir="rtl">
      <Table>
        <TableHeader className="border-b border-line bg-paper-deep">
          <TableRow className="hover:bg-transparent">
            <TableHead className="py-4 text-right font-bold text-ink-600">رقم الطلب</TableHead>
            <TableHead className="py-4 text-right font-bold text-ink-600">العميل</TableHead>
            <TableHead className="py-4 text-right font-bold text-ink-600">التاريخ</TableHead>
            <TableHead className="py-4 text-right font-bold text-ink-600">المنطقة</TableHead>
            <TableHead className="py-4 text-right font-bold text-ink-600">الإجمالي</TableHead>
            <TableHead className="py-4 text-right font-bold text-ink-600">الحالة</TableHead>
            <TableHead className="py-4 text-center font-bold text-ink-600">التفاصيل</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders?.map((order: any) => (
            <TableRow key={order._id} className="border-line transition-colors hover:bg-paper">
              <TableCell className="num py-3 font-mono text-xs font-semibold text-ink-500">
                #{order.orderNumber}
              </TableCell>
              <TableCell className="py-3">
                <div className="font-bold text-ink-900">{order.customerName}</div>
                <div className="num mt-0.5 text-xs text-ink-500">{order.phone}</div>
              </TableCell>
              <TableCell className="py-3 text-sm text-ink-600">
                {format(new Date(order.createdAt), "dd MMMM yyyy", {
                  locale: ar,
                })}
              </TableCell>
              <TableCell className="py-3 font-medium text-ink-700">{order.area}</TableCell>
              <TableCell className="num py-3 font-bold text-brand-700">
                {order.totalAmount} ج.م
              </TableCell>
              <TableCell className="py-3">
                <Badge
                  className={`${statusConfig[order.status]?.color} border-none px-3 py-1 text-xs font-bold shadow-sm`}
                >
                  {order.status}
                </Badge>
              </TableCell>
              <TableCell className="text-center py-3">
                <OrderDetailsPopUp order={order} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
