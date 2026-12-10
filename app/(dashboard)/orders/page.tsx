"use client";

import { useState } from "react";
import { useOrders } from "@/hooks/useOrders";
import { Search, Filter, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import OrderDetailsPopUp from "@/components/admin/OrderDetailsPopUp";
import GlobalSkeletonLoader from "@/components/admin/GlobalSkeletonLoader";

const statusConfig: any = {
  معلق: { color: "border-amber-300 bg-amber-50 text-amber-800" },
  "بانتظار تأكيد العميل": {
    color: "border-orange-300 bg-orange-50 text-orange-800",
  },
  "يتم التحضير": { color: "border-blue-300 bg-blue-50 text-blue-800" },
  "خرج للتوصيل": { color: "border-purple-300 bg-purple-50 text-purple-800" },
  وصل: { color: "border-emerald-300 bg-emerald-50 text-emerald-800" },
  ملغي: { color: "border-brand-300 bg-brand-50 text-brand-800" },
};

export default function OrdersPage() {
  const { orders, isLoading, deleteAllOrders, isDeletingAll } = useOrders();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("الكل");

  // تصفية الطلبات بناءً على البحث والحالة
  const filteredOrders = orders?.filter((order: any) => {
    const matchesSearch =
      order.customerName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.phone?.includes(searchQuery) ||
      order.orderNumber?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.area?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "الكل" || order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleDeleteAll = () => {
    if (
      confirm(
        "⚠️ هل أنت متأكد من حذف جميع الطلبات؟ هذا الإجراء لا يمكن التراجع عنه!",
      )
    ) {
      deleteAllOrders();
    }
  };

  if (isLoading) return <GlobalSkeletonLoader />;

  return (
    <div className="space-y-6" dir="rtl">
      {/* الرأس */}
      <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 md:flex-row md:items-end">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="h-[2px] w-7 bg-brand-700" />
            <p className="text-xs font-bold text-brand-700">
              سجل الطلبات اليومي
            </p>
          </div>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-ink-900">
            إدارة الطلبات
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            عرض وتحديث حالة جميع الطلبات المستلمة.
          </p>
        </div>
        {orders && orders.length > 0 && (
          <Button
            variant="destructive"
            onClick={handleDeleteAll}
            disabled={isDeletingAll}
            className="rounded-[3px] border border-brand-800 bg-brand-700 font-bold text-white shadow-[2px_2px_0_#1c2a22] hover:bg-brand-800"
          >
            <Trash2 className="h-4 w-4" />
            {isDeletingAll ? "جاري الحذف..." : "حذف جميع الطلبات"}
          </Button>
        )}
      </div>

      {/* شريط البحث والفلترة */}
      <div className="ticket flex flex-col gap-3 p-3 md:flex-row">
        {/* البحث */}
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <Input
            type="text"
            placeholder="ابحث بالاسم، رقم الهاتف، رقم الطلب..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-10 rounded-[3px] border-line bg-paper pr-10 text-ink-900 placeholder:text-ink-400"
          />
        </div>

        {/* فلتر الحالة */}
        <div className="flex items-center gap-2 md:w-64">
          <Filter className="h-4 w-4 shrink-0 text-ink-400" />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="h-10 rounded-[3px] border-line bg-paper text-ink-900">
              <SelectValue placeholder="تصفية حسب الحالة" />
            </SelectTrigger>
            <SelectContent className="rounded-[4px] border-line bg-surface text-ink-900">
              <SelectItem value="الكل">جميع الحالات</SelectItem>
              <SelectItem value="معلق">معلق</SelectItem>
              <SelectItem value="بانتظار تأكيد العميل">
                بانتظار تأكيد العميل
              </SelectItem>
              <SelectItem value="يتم التحضير">يتم التحضير</SelectItem>
              <SelectItem value="خرج للتوصيل">خرج للتوصيل</SelectItem>
              <SelectItem value="وصل">وصل</SelectItem>
              <SelectItem value="ملغي">ملغي</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* عداد النتائج */}
      <div className="flex items-center justify-between">
        <div className="num text-sm font-semibold text-ink-500">
          عرض {filteredOrders?.length || 0} من {orders?.length || 0} طلب
        </div>
        <span className="stamp border-ink-400 text-ink-600">
          الدفع عند الاستلام
        </span>
      </div>

      {/* جدول الطلبات */}
      <div className="ticket overflow-hidden">
        <Table>
          <TableHeader className="border-b border-line bg-paper-deep">
            <TableRow className="border-line hover:bg-transparent">
              <TableHead className="text-right font-bold text-ink-600">
                رقم الطلب
              </TableHead>
              <TableHead className="text-right font-bold text-ink-600">
                العميل
              </TableHead>
              <TableHead className="text-right font-bold text-ink-600">
                التاريخ
              </TableHead>
              <TableHead className="text-right font-bold text-ink-600">
                المنطقة
              </TableHead>
              <TableHead className="text-right font-bold text-ink-600">
                الإجمالي
              </TableHead>
              <TableHead className="text-right font-bold text-ink-600">
                الحالة
              </TableHead>
              <TableHead className="text-center font-bold text-ink-600">
                التفاصيل
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders && filteredOrders.length > 0 ? (
              filteredOrders.map((order: any) => (
                <TableRow
                  key={order._id}
                  className="group border-line transition-colors hover:bg-paper"
                >
                  <TableCell className="num font-mono text-sm text-ink-500">
                    {order.orderNumber}
                  </TableCell>
                  <TableCell>
                    <div className="font-bold text-ink-900">
                      {order.customerName}
                    </div>
                    <div className="num text-xs text-ink-500">
                      {order.phone}
                    </div>
                  </TableCell>
                  <TableCell className="num text-xs text-ink-500">
                    {format(new Date(order.createdAt), "dd MMMM yyyy", {
                      locale: ar,
                    })}
                  </TableCell>
                  <TableCell className="font-medium text-ink-600">
                    {order.area}
                  </TableCell>
                  <TableCell className="num font-bold text-brand-700">
                    {order.totalAmount} ج.م
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={`rounded-[3px] border font-bold ${
                        statusConfig[order.status]?.color ||
                        "border-line bg-paper text-ink-600"
                      }`}
                    >
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <OrderDetailsPopUp order={order} />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="py-10 text-center text-ink-500"
                >
                  لا توجد طلبات تطابق البحث
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
