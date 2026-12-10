"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { KeyRound, Loader2, UserPlus } from "lucide-react";
import { createAdmin, changePassword } from "@/services/authService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const createAdminSchema = z.object({
  username: z.string().trim().min(3, "اسم المستخدم مطلوب (3 أحرف على الأقل)"),
  password: z.string().min(6, "كلمة المرور يجب أن تكون 6 أحرف على الأقل"),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "كلمة المرور الحالية مطلوبة"),
  newPassword: z.string().min(6, "كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل"),
});

type CreateAdminValues = z.infer<typeof createAdminSchema>;
type ChangePasswordValues = z.infer<typeof changePasswordSchema>;

const errorMessage = (error: any, fallback: string) => {
  const data = error?.response?.data;
  if (typeof data === "string" && data) return data;
  return data?.message || fallback;
};

export default function AccountPage() {
  const [isCreating, setIsCreating] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  const createForm = useForm<CreateAdminValues>({
    resolver: zodResolver(createAdminSchema),
  });

  const passwordForm = useForm<ChangePasswordValues>({
    resolver: zodResolver(changePasswordSchema),
  });

  const onCreateAdmin = async (values: CreateAdminValues) => {
    setIsCreating(true);
    try {
      await createAdmin(values);
      toast.success("تم إنشاء حساب الأدمن بنجاح");
      createForm.reset();
    } catch (error: any) {
      toast.error(errorMessage(error, "فشل إنشاء الحساب"));
    } finally {
      setIsCreating(false);
    }
  };

  const onChangePassword = async (values: ChangePasswordValues) => {
    setIsChangingPassword(true);
    try {
      await changePassword(values);
      toast.success("تم تحديث كلمة المرور بنجاح");
      passwordForm.reset();
    } catch (error: any) {
      toast.error(errorMessage(error, "فشل تحديث كلمة المرور"));
    } finally {
      setIsChangingPassword(false);
    }
  };

  const createErrors = createForm.formState.errors;
  const passwordErrors = passwordForm.formState.errors;

  return (
    <div className="space-y-8 animate-in fade-in duration-700" dir="rtl">
      <div className="border-b border-line pb-5">
        <div className="flex items-center gap-2.5">
          <span className="h-[2px] w-7 bg-brand-700" />
          <p className="text-xs font-bold text-brand-700">صلاحيات الإدارة</p>
        </div>
        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-ink-900">
          إدارة الحسابات
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          إنشاء حسابات أدمن جديدة وتغيير كلمة مرور الحساب الحالي.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* إنشاء أدمن جديد */}
        <Card className="gap-4 rounded-[4px] border-line bg-surface py-5 shadow-ticket">
          <CardHeader className="border-b border-line">
            <CardTitle className="flex items-center gap-2 font-display text-lg text-ink-900">
              <UserPlus className="h-5 w-5 text-brand-700" />
              أدمن جديد
            </CardTitle>
            <CardDescription>
              الحساب الجديد يقدر يدخل الداشبورد بنفس الصلاحيات
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <form
              onSubmit={createForm.handleSubmit(onCreateAdmin)}
              className="space-y-4"
            >
              <div className="space-y-2">
                <Label htmlFor="new-username">اسم المستخدم</Label>
                <Input
                  id="new-username"
                  placeholder="admin2"
                  autoComplete="off"
                  {...createForm.register("username")}
                  className={createErrors.username ? "border-red-500" : ""}
                />
                {createErrors.username && (
                  <p className="text-xs text-red-500">
                    {createErrors.username.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="new-password">كلمة المرور</Label>
                <Input
                  id="new-password"
                  type="password"
                  placeholder="••••••••"
                  autoComplete="new-password"
                  {...createForm.register("password")}
                  className={createErrors.password ? "border-red-500" : ""}
                />
                {createErrors.password && (
                  <p className="text-xs text-red-500">
                    {createErrors.password.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isCreating}
                className="w-full rounded-[3px] border border-ink-900 bg-brand-700 font-bold text-white shadow-[2px_2px_0_#1c2a22] hover:bg-brand-800"
              >
                {isCreating ? (
                  <>
                    <Loader2 className="ml-2 h-4 w-4 animate-spin" /> جاري
                    الإنشاء...
                  </>
                ) : (
                  "إنشاء الحساب"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* تغيير كلمة المرور */}
        <Card className="gap-4 rounded-[4px] border-line bg-surface py-5 shadow-ticket">
          <CardHeader className="border-b border-line">
            <CardTitle className="flex items-center gap-2 font-display text-lg text-ink-900">
              <KeyRound className="h-5 w-5 text-emerald-700" />
              تغيير كلمة المرور
            </CardTitle>
            <CardDescription>
              تخص الحساب المسجّل دخوله حاليًا على هذا المتصفح
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <form
              onSubmit={passwordForm.handleSubmit(onChangePassword)}
              className="space-y-4"
            >
              <div className="space-y-2">
                <Label htmlFor="current-password">كلمة المرور الحالية</Label>
                <Input
                  id="current-password"
                  type="password"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  {...passwordForm.register("currentPassword")}
                  className={passwordErrors.currentPassword ? "border-red-500" : ""}
                />
                {passwordErrors.currentPassword && (
                  <p className="text-xs text-red-500">
                    {passwordErrors.currentPassword.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="next-password">كلمة المرور الجديدة</Label>
                <Input
                  id="next-password"
                  type="password"
                  placeholder="••••••••"
                  autoComplete="new-password"
                  {...passwordForm.register("newPassword")}
                  className={passwordErrors.newPassword ? "border-red-500" : ""}
                />
                {passwordErrors.newPassword && (
                  <p className="text-xs text-red-500">
                    {passwordErrors.newPassword.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isChangingPassword}
                className="w-full rounded-[3px] border border-ink-900 bg-emerald-700 font-bold text-white shadow-[2px_2px_0_#1c2a22] hover:bg-emerald-800"
              >
                {isChangingPassword ? (
                  <>
                    <Loader2 className="ml-2 h-4 w-4 animate-spin" /> جاري
                    الحفظ...
                  </>
                ) : (
                  "تحديث كلمة المرور"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
