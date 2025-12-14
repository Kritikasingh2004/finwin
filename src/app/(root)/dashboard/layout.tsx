import DashboardPage from "./page";
import { PacmanLoader } from "react-spinners";
import { Suspense } from "react";

export default function Layout() {
  return (
    <div className="px-5">
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-6xl font-bold tracking-tight gradient-title">
          Dashboard
        </h1>
      </div>
      <Suspense fallback={<PacmanLoader className="mt-4" color="#8AE500" />}>
        <DashboardPage />
      </Suspense>
    </div>
  );
}
