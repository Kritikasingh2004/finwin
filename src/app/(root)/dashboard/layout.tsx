import { PacmanLoader } from "react-spinners";
import { Suspense } from "react";
import DashboardPage from "@/app/(root)/dashboard/page";

export default function Layout() {
  return (
    <div className="px-5 min-h-[90dvh] flex flex-col justify-center md:pt-0 my-30">
      <Suspense
        fallback={
          <PacmanLoader
            className="w-full min-h-[50dvh] flex items-center justify-center mx-auto"
            size="50"
            color="#8AE500"
          />
        }
      >
        <div className="flex items-center justify-between">
          <h1 className="text-6xl font-bold tracking-tight gradient-title mb-5">
            Dashboard
          </h1>
        </div>
        <DashboardPage />
      </Suspense>
    </div>
  );
}
