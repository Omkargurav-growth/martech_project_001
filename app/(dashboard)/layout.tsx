import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/session";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <Sidebar userRole={user.role} />
      <div className="lg:ml-64 flex flex-col min-h-screen">
        <Topbar user={user} />
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
