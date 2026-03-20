"use client";

import { UserButton } from "@clerk/nextjs";
import { usePathname } from "next/navigation";

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "Overview",
  "/dashboard/compose": "Compose",
  "/dashboard/schedule": "Schedule",
  "/dashboard/accounts": "Accounts",
  "/dashboard/analytics": "Analytics",
  "/dashboard/growth": "Growth",
  "/dashboard/settings": "Settings",
};

export default function Header() {
  const pathname = usePathname();
  const title = PAGE_TITLES[pathname] || "Dashboard";

  return (
    <header className="h-14 border-b bg-white flex items-center justify-between px-6">
      <h1 className="text-lg font-semibold">{title}</h1>
      <div className="flex items-center gap-4">
        <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">
          Free Plan
        </span>
        <UserButton afterSignOutUrl="/" />
      </div>
    </header>
  );
}
