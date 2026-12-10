"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useOrders } from "@/hooks/useOrders";
import {
  Eye,
  Printer,
  Phone,
  MapPin,
  Package,
  Clock,
  Trash2,
  Loader2,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";

// الحالات التي يُسمح فيها بتعديل الكميات الفعلية
const EDITABLE_STATUSES = ["معلق", "بانتظار تأكيد العميل", "يتم التحضير"];

export default function OrderDetailsPopUp({ order }: { order: any }) {
  const {
    updateStatus,
    isUpdating,
    deleteOrder,
    isDeleting,
    updateItems,
    isUpdatingItems,
  } = useOrders();
  const [open, setOpen] = useState(false);

  const canEditItems = EDITABLE_STATUSES.includes(order.status);

  // تعديلات الوزن/الكمية الفعلية قبل الحفظ
  const [actuals, setActuals] = useState<Record<string, string>>({});

  const money = (value: number) =>
    Math.round((value + Number.EPSILON) * 100) / 100;

  const quantityOf = (item: any) => {
    const raw = actuals[item._id];
    const value =
      raw !== undefined
        ? Number(raw)
        : Number(item.actualQuantity ?? item.quantity);
    return Number.isFinite(value) && value > 0 ? value : 0;
  };

  const previewSubTotal = order.items.reduce(
    (sum: number, item: any) => sum + item.price * quantityOf(item),
    0,
  );
  const previewTotal = previewSubTotal + (Number(order.deliveryPrice) || 0);
  const hasQuantityChanges = Object.keys(actuals).length > 0;
  const hasInvalidQuantity = order.items.some(
    (item: any) => quantityOf(item) <= 0,
  );

  const handleSaveActuals = () => {
    if (!canEditItems) return;

    updateItems(
      {
        orderNumber: order.orderNumber,
        items: order.items.map((item: any) => ({
          itemId: item._id,
          actualQuantity: quantityOf(item),
        })),
      },
      { onSuccess: () => setActuals({}) },
    );
  };

  const handlePrint = () => {
    const windowPrint = window.open("", "", "width=800,height=900");

    if (windowPrint) {
      windowPrint.document.write(`
      <html dir="rtl">
        <head>
          <title>فاتورة رقم ${order.orderNumber}</title>
          <style>
            @page { size: auto; margin: 10mm; }
            body { 
              font-family: 'Arial', sans-serif; 
              padding: 0; 
              margin: 0;
              color: #000;
            }
            .invoice-box {
              max-width: 800px;
              margin: auto;
              padding: 20px;
              border: 1px solid #eee;
              line-height: 24px;
            }
            .header {
              text-align: center;
              margin-bottom: 30px;
              border-bottom: 2px solid #333;
              padding-bottom: 10px;
            }
            .header h1 { margin: 0; font-size: 24px; }
            .header p { margin: 5px 0; color: #555; }
            
            .info-section {
              display: flex;
              justify-content: space-between;
              margin-bottom: 30px;
            }
            .info-box { flex: 1; }
            .info-box h4 { margin: 0 0 5px 0; border-bottom: 1px solid #ddd; display: inline-block; }
            
            table {
              width: 100%;
              border-collapse: collapse;
              margin-bottom: 30px;
            }
            th { 
              background: #f8f9fa; 
              border: 1px solid #dee2e6; 
              padding: 10px;
              text-align: right;
            }
            td { 
              border: 1px solid #dee2e6; 
              padding: 10px;
              text-align: right;
            }
            
            .totals {
              width: 40%;
              margin-right: auto;
            }
            .total-row {
              display: flex;
              justify-content: space-between;
              padding: 5px 0;
            }
            .final-total {
              border-top: 2px solid #333;
              font-weight: bold;
              font-size: 18px;
              margin-top: 10px;
              padding-top: 10px;
            }
            @media print {
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="invoice-box">
            <div className="header">
              <h1>طيور أبو عبده الزغوي</h1>
              <p>رقم الفاتورة: ${order.orderNumber}</p>
              <p>التاريخ: ${new Date(order.createdAt).toLocaleDateString("ar-EG")}</p>
            </div>

            <div className="info-section">
              <div className="info-box">
                <h4>بيانات العميل:</h4>
                <p>الاسم: ${order.customerName}</p>
                <p>الهاتف: ${order.phone}</p>
              </div>
              <div className="info-box">
                <h4>العنوان:</h4>
                <p>المنطقة: ${order.area}</p>
                <p>العنوان بالتفصيل: ${order.address}</p>
              </div>
            </div>

            <table>
              <thead>
                <tr>
                  <th>الصنف</th>
                  <th>الكمية</th>
                  <th>السعر</th>
                  <th>الإجمالي</th>
                </tr>
              </thead>
              <tbody>
                ${order.items
                  .map(
                    (item: any) => `
                  <tr>
                    <td>${item.name}</td>
                    <td>${item.actualQuantity ?? item.quantity} ${item.unit}</td>
                    <td>${item.price} ج.م</td>
                    <td>${Math.round(item.price * (item.actualQuantity ?? item.quantity) * 100) / 100} ج.م</td>
                  </tr>
                `,
                  )
                  .join("")}
              </tbody>
            </table>

            <div className="totals">
              <div className="total-row">
                <span>الإجمالي الفرعي:</span>
                <span>${order.subTotal} ج.م</span>
              </div>
              <div className="total-row">
                <span>مصاريف التوصيل:</span>
                <span>${order.deliveryPrice} ج.م</span>
              </div>
              <div className="total-row final-total">
                <span>الإجمالي الكلي:</span>
                <span>${order.totalAmount} ج.م</span>
              </div>
            </div>
          </div>
        </body>
      </html>
    `);
      windowPrint.document.close();
      // تأخير بسيط لضمان تحميل المحتوى قبل فتح نافذة الطباعة
      setTimeout(() => {
        windowPrint.focus();
        windowPrint.print();
        windowPrint.close();
      }, 250);
    }
  };

  const handleDelete = () => {
    if (confirm(`هل أنت متأكد من حذف الطلب #${order.orderNumber}؟`)) {
      deleteOrder(order.orderNumber);
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
          <Eye className="h-4 w-4 text-ink-600" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader className="border-b pb-4">
          <DialogTitle
            className="flex justify-between items-center text-right"
            dir="rtl"
          >
            <span className="flex items-center gap-2">
              <Package className="text-brand-600" /> تفاصيل الطلب #
              {order.orderNumber}
            </span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handlePrint}>
                <Printer className="ml-2 h-4 w-4" /> طباعة الفاتورة
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={handleDelete}
                disabled={isDeleting}
              >
                <Trash2 className="ml-2 h-4 w-4" />
                {isDeleting ? "جاري الحذف..." : "حذف الطلب"}
              </Button>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="py-4 space-y-6 text-right" dir="rtl">
          {/* تغيير الحالة */}
          <div className="flex items-center justify-between rounded-[3px] border border-line bg-paper p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-ink-500" />
              <span className="text-sm font-bold">حالة الطلب الحالية:</span>
            </div>
            <Select
              defaultValue={order.status}
              onValueChange={(value) =>
                updateStatus({ orderNumber: order.orderNumber, status: value })
              }
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="تغيير الحالة" />
              </SelectTrigger>
              <SelectContent>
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

          {/* محتوى الفاتورة (الجزء القابل للطباعة) */}
          <div className="space-y-4 p-2">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="space-y-1">
                <p className="flex items-center gap-1 text-ink-500">
                  <Phone className="h-3 w-3" /> العميل
                </p>
                <p className="font-bold">{order.customerName}</p>
                <p className="num text-ink-600">{order.phone}</p>
              </div>
              <div className="space-y-1">
                <p className="flex items-center gap-1 text-ink-500">
                  <MapPin className="h-3 w-3" /> العنوان
                </p>
                <p className="font-bold">{order.area}</p>
                <p className="line-clamp-2 text-ink-600">{order.address}</p>
              </div>
            </div>

            <div className="overflow-hidden rounded-[3px] border border-line">
              <table className="w-full text-sm">
                <thead className="bg-paper-deep">
                  <tr>
                    <th className="p-2 text-right">الصنف</th>
                    <th className="p-2 text-center">المطلوب</th>
                    <th className="p-2 text-center">الفعلي</th>
                    <th className="p-2 text-left">الإجمالي</th>
                  </tr>
                </thead>
                <tbody>
                  {order.items.map((item: any) => (
                    <tr key={item._id} className="border-t">
                      <td className="p-2 font-medium">
                        {item.name}
                        <span className="block text-[11px] text-ink-400">
                          {item.price} ج.م / {item.unit}
                        </span>
                      </td>
                      <td className="num whitespace-nowrap p-2 text-center text-ink-500">
                        {item.quantity} {item.unit}
                      </td>
                      <td className="p-2 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Input
                            type="number"
                            inputMode="decimal"
                            step="any"
                            min="0"
                            value={
                              actuals[item._id] ??
                              String(item.actualQuantity ?? item.quantity)
                            }
                            onChange={(e) =>
                              setActuals((prev) => ({
                                ...prev,
                                [item._id]: e.target.value,
                              }))
                            }
                            disabled={!canEditItems}
                            className="h-8 w-20 text-center"
                            aria-label={`الكمية الفعلية لـ ${item.name}`}
                          />
                          <span className="text-xs text-ink-400">
                            {item.unit}
                          </span>
                        </div>
                      </td>
                      <td className="p-2 text-left whitespace-nowrap">
                        {money(item.price * quantityOf(item))} ج.م
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-3 text-sm border-t pt-4">
              <div className="flex justify-between">
                <span className="text-ink-500">الإجمالي الفرعي:</span>
                <span>{money(previewSubTotal)} ج.م</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-500">
                  مصاريف التوصيل ({order.area}):
                </span>
                <span>{money(Number(order.deliveryPrice) || 0)} ج.م</span>
              </div>
              <div className="flex justify-between text-lg font-black text-brand-700 border-t pt-2">
                <span>الإجمالي النهائي:</span>
                <span>{money(previewTotal)} ج.م</span>
              </div>

              <Button
                onClick={handleSaveActuals}
                disabled={
                  !canEditItems ||
                  !hasQuantityChanges ||
                  hasInvalidQuantity ||
                  isUpdatingItems
                }
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                {isUpdatingItems ? (
                  <>
                    <Loader2 className="ml-2 h-4 w-4 animate-spin" /> جاري
                    الحفظ...
                  </>
                ) : (
                  "حفظ الكميات الفعلية وإعادة حساب الإجمالي"
                )}
              </Button>
              {!canEditItems && (
                <p className="text-xs text-ink-500">
                  الطلب في حالة «{order.status}»؛ لا يمكن تعديل الكميات الفعلية
                  بعد خروج الطلب للتوصيل.
                </p>
              )}
              {hasInvalidQuantity && (
                <p className="text-xs text-red-500">
                  أدخل كمية أكبر من صفر لكل صنف.
                </p>
              )}
              {hasQuantityChanges && !hasInvalidQuantity && (
                <p className="text-xs text-amber-600">
                  الإجمالي المعروض سيُثبَّت على الطلب بعد الحفظ.
                </p>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
