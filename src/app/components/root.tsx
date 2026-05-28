import { Outlet } from "react-router";
import { Navigation } from "@/app/components/navigation";
import { SkipLink } from "@/app/components/skip-link";

export function Root() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <SkipLink />
      <Navigation />
      <Outlet />
    </div>
  );
}