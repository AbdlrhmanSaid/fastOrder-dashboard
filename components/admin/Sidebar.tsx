"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Map,
  Gift,
  LogOut,
  Menu,
  X,
  UserCog,
} from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { Logo } from "@/components/admin/Logo";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";

const menuItems = [
  { name: "الإحصائيات", href: "/", icon: LayoutDashboard },
  { name: "الطلبات", href: "/orders", icon: ShoppingCart },
  { name: "المنتجات", href: "/products", icon: Package },
  { name: "المناطق", href: "/areas", icon: Map },
  { name: "العروض", href: "/offers", icon: Gift },
  { name: "الحسابات", href: "/account", icon: UserCog },
];

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    toast.success("تم تسجيل الخروج بنجاح");
    router.replace("/login");
  };

  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed left-4 top-4 z-50 grid h-11 w-11 place-items-center rounded-[4px] border border-line bg-surface text-ink-700 shadow-ticket transition-colors hover:bg-paper lg:hidden"
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Overlay للشاشات الصغيرة */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-ink-950/60 lg:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 right-0 z-40 flex h-screen w-72 flex-col border-l border-ink-950 bg-ink-900 font-sans text-paper transition-transform duration-300 ease-in-out lg:static lg:translate-x-0",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
        dir="rtl"
      >
        <div className="border-b border-ink-700 px-6 py-5">
          <Link href="/" onClick={closeSidebar} className="inline-block">
            <Logo variant="dark" subtitle="لوحة الإدارة" />
          </Link>
        </div>

        <div className="px-6 pb-2 pt-5">
          <p className="text-[11px] font-bold text-ink-400">القائمة الرئيسية</p>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-4 pb-4">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeSidebar}
                className={cn(
                  "group flex items-center gap-3 rounded-[4px] border px-4 py-3 transition-all duration-150",
                  isActive
                    ? "border-ink-950 bg-brand-700 font-bold text-white shadow-[2px_2px_0_#111b16]"
                    : "border-transparent font-semibold text-ink-200 hover:border-ink-700 hover:bg-ink-800 hover:text-paper",
                )}
              >
                <item.icon
                  className={cn(
                    "h-5 w-5 shrink-0",
                    isActive
                      ? "text-white"
                      : "text-ink-400 group-hover:text-brand-300",
                  )}
                  strokeWidth={isActive ? 2.5 : 2}
                />
                <span className="text-[15px]">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* تسجيل الخروج */}
        <div className="mx-4 mb-4 rounded-[4px] border border-ink-700 bg-ink-800 p-2">
          <button
            onClick={handleLogout}
            className="group flex w-full items-center justify-center gap-2 rounded-[3px] px-4 py-3 font-bold text-ink-200 transition-colors duration-150 hover:bg-ink-700 hover:text-paper"
          >
            <LogOut className="h-5 w-5 text-ink-400 transition-colors group-hover:text-brand-300" />
            <span>تسجيل الخروج</span>
          </button>
          <p className="pb-2 pt-1 text-center text-[10px] text-ink-400">
            الدفع عند الاستلام
          </p>
        </div>
      </aside>
    </>
  );
}
