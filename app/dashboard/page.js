import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/data/auth-server";
import { getProgramOptions } from "@/lib/data/programs";
import DashboardClient from "@/components/dashboard/DashboardClient";

export const metadata = {
  title: "لوحة التحكم",
  robots: { index: false, follow: false },
};

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const programs = await getProgramOptions();

  return (
    <main className="page">
      <DashboardClient programs={programs} userEmail={user.email} />
    </main>
  );
}
