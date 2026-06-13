import { Dashboard } from "@/components/dashboard/dashboard";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";

export default function Home() {
  return (
    <div className="min-h-screen bg-muted/30">
      <DashboardHeader />
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-medium text-muted-foreground">Overview</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
            Dashboard
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
            Monitor consultation activity and quickly review your latest
            recordings.
          </p>
        </div>

        <Dashboard />
      </main>
    </div>
  );
}
