"use client";

import Link from "next/link";
import { useOrders } from "@/hooks/useOrders";
import { useProducts } from "@/hooks/useProducts";
import { useAreas } from "@/hooks/useAreas";
import {
  ArrowLeft,
  Clock,
  DollarSign,
  MapPinned,
  PackageCheck,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { format, isSameDay, startOfDay, subDays } from "date-fns";
import { ar } from "date-fns/locale";

const statusStyles: Record<string, string> = {
  معلق: "bg-amber-100 text-amber-700",
  "بانتظار تأكيد العميل": "bg-orange-100 text-orange-700",
  "يتم التحضير": "bg-blue-100 text-blue-700",
  "خرج للتوصيل": "bg-purple-100 text-purple-700",
  وصل: "bg-emerald-100 text-emerald-700",
  ملغي: "bg-red-100 text-red-700",
};

const money = (value: number) => value.toLocaleString("ar-EG");

export default function DashboardPage() {
  const { orders, isLoading: isLoadingOrders } = useOrders();
  const { products, isLoading: isLoadingProducts } = useProducts();
  const { areas } = useAreas();

  const isLoading = isLoadingOrders || isLoadingProducts;
  const validOrders = (orders ?? []).filter(
    (order: any) => order.status !== "ملغي",
  );

  const totalSales = validOrders.reduce(
    (acc: number, order: any) => acc + (order.totalAmount || 0),
    0,
  );
  const pendingOrders =
    orders?.filter((order: any) => order.status === "معلق").length || 0;
  const completedOrders =
    orders?.filter((order: any) => order.status === "وصل").length || 0;

  const stats = [
    {
      title: "إجمالي المبيعات",
      value: `${money(totalSales)} ج.م`,
      icon: DollarSign,
      color: "text-brand-600",
      bg: "bg-brand-50",
      border: "border-brand-100",
      accent: "bg-brand-500",
    },
    {
      title: "طلبات معلقة",
      value: pendingOrders,
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-50",
      border: "border-amber-100",
      accent: "bg-amber-500",
    },
    {
      title: "طلبات مكتملة",
      value: completedOrders,
      icon: PackageCheck,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      border: "border-emerald-100",
      accent: "bg-emerald-500",
    },
    {
      title: "إجمالي المنتجات",
      value: products?.length || 0,
      icon: ShoppingBag,
      color: "text-stone-600",
      bg: "bg-stone-100",
      border: "border-stone-200",
      accent: "bg-stone-400",
    },
  ];

  // مبيعات آخر 7 أيام من الطلبات الفعلية (بدون الملغية)
  const chartData = Array.from({ length: 7 }, (_, index) => {
    const day = startOfDay(subDays(new Date(), 6 - index));

    return {
      date: format(day, "dd MMM", { locale: ar }),
      sales: validOrders
        .filter(
          (order: any) =>
            order.createdAt && isSameDay(new Date(order.createdAt), day),
        )
        .reduce((acc: number, order: any) => acc + (order.totalAmount || 0), 0),
    };
  });

  const hasSales = chartData.some((day) => day.sales > 0);
  const recentOrders = orders?.slice(0, 5) || [];

  if (isLoading) {
    return (
      <div className="space-y-8" dir="rtl">
        <div className="h-28 animate-pulse rounded-[4px] border border-line bg-surface" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-32 animate-pulse rounded-[4px] border border-line bg-surface"
            />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-8 xl:grid-cols-3">
          <div className="h-96 animate-pulse rounded-[4px] border border-line bg-surface xl:col-span-2" />
          <div className="h-96 animate-pulse rounded-[4px] border border-line bg-surface" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8" dir="rtl">
      {/* الرأس */}
      <div className="ticket flex flex-col justify-between gap-5 p-5 md:flex-row md:items-center md:p-6">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="h-[2px] w-7 bg-brand-700" />
            <p className="text-xs font-bold text-brand-700">لوحة التحكم</p>
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-ink-900 md:text-3xl">
            لوحة القيادة
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            نظرة سريعة على أداء المتجر وطلباته.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="num inline-flex items-center gap-2 rounded-[3px] border border-line bg-paper px-3.5 py-2.5 text-sm font-bold text-ink-600">
            <Clock className="h-4 w-4 text-brand-700" />
            {new Date().toLocaleDateString("ar-EG", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
          <Link
            href="/orders"
            className="inline-flex items-center gap-2 rounded-[4px] border border-ink-900 bg-brand-700 px-4 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0_#1c2a22] transition-all duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_4px_0_#1c2a22]"
          >
            إدارة الطلبات
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* كروت الإحصائيات */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06 }}
          >
            <div className="ticket ticket-hover h-full p-4 md:p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-bold text-ink-500">
                  {stat.title}
                </span>
                <span
                  className={`grid h-9 w-9 place-items-center rounded-[3px] border ${stat.bg} ${stat.border} ${stat.color}`}
                >
                  <stat.icon className="h-4 w-4" />
                </span>
              </div>
              <div className="num mt-3 font-display text-2xl font-bold text-ink-900 md:text-3xl">
                {stat.value}
              </div>
              <p className="mt-3 border-t border-dashed border-line pt-2 text-[11px] font-bold text-ink-400">
                محدث لحظيًا
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 xl:grid-cols-3">
        {/* رسم بياني للمبيعات */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="xl:col-span-2"
        >
          <Card className="h-full gap-4 rounded-[4px] border-line bg-surface py-5 shadow-ticket">
            <CardHeader className="border-b border-line pb-4">
              <CardTitle className="flex items-center gap-2 font-display text-lg font-bold text-ink-900">
                <TrendingUp className="h-5 w-5 text-brand-700" />
                المبيعات خلال آخر 7 أيام
              </CardTitle>
              <CardDescription className="text-sm text-ink-500">
                مجموع قيمة الطلبات غير الملغية لكل يوم
              </CardDescription>
            </CardHeader>
            <CardContent>
              {hasSales ? (
                <div className="mt-2 h-[320px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={chartData}
                      margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient
                          id="colorSales"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#a93327"
                            stopOpacity={0.3}
                          />
                          <stop
                            offset="95%"
                            stopColor="#a93327"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <XAxis
                        dataKey="date"
                        stroke="#94a3b8"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis
                        stroke="#94a3b8"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => `${value}`}
                      />
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#e2e8f0"
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#fff",
                          borderRadius: "12px",
                          border: "1px solid #e2e8f0",
                          boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                          direction: "rtl",
                        }}
                        itemStyle={{ color: "#1e293b", fontWeight: "bold" }}
                        formatter={(value) => [
                          `${money(Number(value))} ج.م`,
                          "المبيعات",
                        ]}
                      />
                      <Area
                        type="monotone"
                        dataKey="sales"
                        name="المبيعات"
                        stroke="#a93327"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorSales)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="flex h-[320px] flex-col items-center justify-center gap-3 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-50">
                    <TrendingUp className="h-7 w-7 text-slate-300" />
                  </div>
                  <p className="font-bold text-slate-600">
                    لا توجد مبيعات خلال آخر 7 أيام
                  </p>
                  <p className="text-sm font-medium text-slate-400">
                    سيظهر الرسم البياني تلقائيًا عند وصول أول طلب.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* أحدث الطلبات */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.26 }}
          className="xl:col-span-1"
        >
          <Card className="flex h-full flex-col gap-4 rounded-[4px] border-line bg-surface py-5 shadow-ticket">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 border-b border-line pb-4">
              <CardTitle className="flex items-center gap-2 font-display text-lg font-bold text-ink-900">
                <Clock className="h-5 w-5 text-brand-700" />
                أحدث الطلبات
              </CardTitle>
                              <Link
                href="/orders"
                className="text-xs font-bold text-brand-700 hover:text-brand-800"
              >
                عرض الكل
              </Link>
            </CardHeader>
            <CardContent className="flex-1 p-0">
              <div className="divide-y divide-line">
                {recentOrders.length > 0 ? (
                  recentOrders.map((order: any) => (
                    <div
                      key={order._id}
                      className="flex items-center justify-between gap-3 p-4 transition-colors hover:bg-paper"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-bold text-ink-900">
                          {order.customerName}
                        </p>
                        <p className="mt-0.5 truncate text-sm text-ink-500">
                          {order.area}
                        </p>
                      </div>
                      <div className="shrink-0 text-left">
                        <p className="num font-bold text-ink-900">
                          {money(order.totalAmount)} ج.م
                        </p>
                        <span
                          className={`mt-1 inline-block rounded-[3px] border border-line px-2 py-1 text-[11px] font-bold ${
                            statusStyles[order.status] ||
                            "bg-paper text-ink-600"
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center">
                    <p className="font-medium text-slate-500">
                      لا توجد طلبات حديثة
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* مناطق التوصيل */}
      <Card className="gap-4 rounded-[4px] border-line bg-surface py-5 shadow-ticket">
        <CardHeader className="border-b border-line pb-4">
          <CardTitle className="flex items-center gap-2 font-display text-lg font-bold text-ink-900">
            <MapPinned className="h-5 w-5 text-brand-700" />
            مناطق التوصيل
          </CardTitle>
          <CardDescription className="text-sm text-ink-500">
            المناطق المتاحة ورسوم التوصيل الخاصة بها
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {!areas?.length ? (
            <div className="space-y-3 p-10 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-50">
                <MapPinned className="h-7 w-7 text-slate-300" />
              </div>
              <p className="font-medium text-slate-500">
                لا توجد مناطق تغطية حالياً
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4">
              {areas.slice(0, 4).map((area: any) => (
                <div
                  key={area._id}
                  className="flex flex-col gap-3 border border-line bg-paper p-4 transition-colors hover:border-ink-400"
                >
                  <span className="font-bold text-ink-900">{area.name}</span>
                  <span className="num w-fit rounded-[3px] border border-brand-200 bg-brand-50 px-2.5 py-1 text-sm font-bold text-brand-700">
                    {money(area.deliveryPrice)} ج.م توصيل
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
