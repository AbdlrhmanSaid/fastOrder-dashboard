import { Sidebar } from "@/components/admin/Sidebar";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex h-screen overflow-hidden bg-paper">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-4 pt-20 md:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
}
