"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import api from "@/lib/axios";
import { useAuthStore } from "@/store/useAuthStore";
import { Logo } from "@/components/admin/Logo";

// مكونات Shadcn
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Phone, ShieldCheck, Truck } from "lucide-react";

// 1. تحديد قواعد التحقق (Validation)
const loginSchema = z.object({
  username: z.string().min(3, "اسم المستخدم مطلوب"),
  password: z.string().min(6, "كلمة المرور يجب أن تكون 6 أحرف على الأقل"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    try {
      const response = await api.post("/auth/login", data);

      // حفظ البيانات في Zustand
      setAuth(response.data.user, response.data.token);

      toast.success("تم تسجيل الدخول بنجاح!");
      router.replace("/");
      router.refresh();
    } catch (error: any) {
      const message =
        error.response?.data?.message || "بيانات الدخول غير صحيحة";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen bg-paper lg:grid-cols-[1fr_1.1fr]">
      {/* لوحة العلامة */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-ink-900 p-10 text-paper lg:flex">
        <Logo variant="dark" subtitle="لوحة إدارة المتجر" />

        <div>
          <span className="stamp border-brand-300 text-brand-300">
            طازج يوميًا
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.2] text-paper">
            كل طلبات السوق
            <span className="block">في تذكرة واحدة</span>
          </h1>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-300">
            تابع الطلبات، حدّث المنتجات والمناطق، واطبع الفواتير من مكان واحد.
          </p>

          <div className="mt-8 border-t border-ink-700 pt-5">
            <div className="flex items-center gap-3 text-sm text-ink-200">
              <Truck className="h-4 w-4 text-brand-300" />
              <span>تتبع التوصيل لكل منطقة</span>
            </div>
            <div className="mt-3 flex items-center gap-3 text-sm text-ink-200">
              <ShieldCheck className="h-4 w-4 text-brand-300" />
              <span>صلاحيات أدمن محمية</span>
            </div>
            <div className="mt-3 flex items-center gap-3 text-sm text-ink-200">
              <Phone className="h-4 w-4 shrink-0 text-brand-300" />
              <span>التوصيل:</span>
              <span className="num" dir="ltr">
                01551270329 - 01003845619
              </span>
            </div>
          </div>
        </div>

        <p className="text-xs text-ink-400">
          © 2026 طيور أبو عبده الزغوي — كل الحقوق محفوظة
        </p>
      </div>

      {/* نموذج الدخول */}
      <div className="flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <div className="mb-6 lg:hidden">
            <Logo variant="light" subtitle="لوحة إدارة المتجر" />
          </div>

          <div className="ticket p-6 md:p-7">
            <span className="stamp border-ink-400 text-ink-600">
              دخول الإدارة
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold text-ink-900">
              تسجيل الدخول
            </h2>
            <p className="mt-1 text-sm text-ink-500">
              ادخل بحساب الأدمن لإدارة الطلبات والمنتجات.
            </p>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="mt-6 flex flex-col gap-4"
            >
              {/* حقل اسم المستخدم */}
              <div className="flex flex-col gap-2">
                <Label htmlFor="username">اسم المستخدم</Label>
                <Input
                  id="username"
                  placeholder="admin"
                  autoComplete="username"
                  {...register("username")}
                  aria-invalid={!!errors.username}
                  className={`h-11 rounded-[4px] border-line bg-surface ${
                    errors.username ? "border-brand-500" : ""
                  }`}
                />
                {errors.username && (
                  <p className="text-xs font-semibold text-brand-700">
                    {errors.username.message}
                  </p>
                )}
              </div>

              {/* حقل كلمة المرور */}
              <div className="flex flex-col gap-2">
                <Label htmlFor="password">كلمة المرور</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  {...register("password")}
                  aria-invalid={!!errors.password}
                  className={`h-11 rounded-[4px] border-line bg-surface ${
                    errors.password ? "border-brand-500" : ""
                  }`}
                />
                {errors.password && (
                  <p className="text-xs font-semibold text-brand-700">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="mt-2 h-11 rounded-[4px] border border-ink-900 bg-brand-700 font-bold text-white shadow-[3px_3px_0_#1c2a22] transition-all duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:bg-brand-800 hover:shadow-[4px_4px_0_#1c2a22]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                    جاري التحقق...
                  </>
                ) : (
                  "دخول"
                )}
              </Button>
            </form>
          </div>

          <p className="mt-6 text-center text-xs text-ink-400">
            بيانات الدخول تُدار من صفحة الحسابات بعد تسجيل الدخول.
          </p>
        </div>
      </div>
    </div>
  );
}
