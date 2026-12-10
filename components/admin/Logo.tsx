// علامة المتجر: دجاجة بسيطة داخل مربع حبر — مطابقة لهوية المتجر
function HenMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {/* ريش الذيل */}
      <path
        d="M7.6 19.4 3.9 15.4"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M8.6 22.1 4.4 20.5"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      {/* الأرجل */}
      <path
        d="M11 25.2v3.3M15.2 25.2v3.3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* الجسم */}
      <ellipse cx="13.2" cy="20.3" rx="6.9" ry="5.2" fill="currentColor" />
      {/* الرقبة */}
      <path
        d="M17.1 17.3 20.5 13.3"
        stroke="currentColor"
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      {/* الرأس */}
      <circle cx="22.2" cy="11.5" r="3.3" fill="currentColor" />
      {/* العرف */}
      <circle cx="21.1" cy="8" r="1.3" fill="#c94f3f" />
      <circle cx="23.3" cy="7.7" r="1.5" fill="#c94f3f" />
      {/* المنقار */}
      <path d="M25 10.8 28.1 11.5 25 12.4Z" fill="#b07d21" />
      {/* العين */}
      <circle cx="23.3" cy="10.8" r="0.62" fill="#1c2a22" />
      {/* الدلاية */}
      <circle cx="24.6" cy="13.5" r="0.95" fill="#c94f3f" />
    </svg>
  );
}

interface LogoProps {
  variant?: "dark" | "light";
  subtitle?: string;
}

export function Logo({
  variant = "dark",
  subtitle = "لوحة الإدارة",
}: LogoProps) {
  const isDark = variant === "dark";

  return (
    <div className="flex items-center gap-3">
      <span
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-[4px] border text-paper ${
          isDark
            ? "border-ink-600 bg-ink-800 shadow-[2px_2px_0_#111b16]"
            : "border-ink-900 bg-ink-900 shadow-ticket"
        }`}
      >
        <HenMark className="h-7 w-7" />
      </span>

      <div className="leading-tight">
        <span
          className={`block font-display text-lg font-bold tracking-tight ${
            isDark ? "text-paper" : "text-ink-900"
          }`}
        >
          طيور{" "}
          <span className={isDark ? "text-brand-300" : "text-brand-700"}>
            أبو عبده الزغوي
          </span>
        </span>
        <span
          className={`mt-1 block text-[11px] font-semibold ${
            isDark ? "text-ink-300" : "text-ink-500"
          }`}
        >
          {subtitle}
        </span>
      </div>
    </div>
  );
}
