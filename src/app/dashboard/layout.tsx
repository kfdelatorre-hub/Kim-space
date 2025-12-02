"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getToken } from "@/lib/auth";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [tokenLoaded, setTokenLoaded] = useState(false);

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.push("/login");
    } else {
      setTokenLoaded(true);
    }
  }, [router]);

  if (!tokenLoaded) return null;

  return (
    <div className="flex flex-col h-screen bg-[var(--bg-primary)] text-white">
      <header className="bg-[var(--bg-secondary)] shadow-xl border-b border-[var(--bg-tertiary)] flex items-center justify-between p-4">
        <h2 className="font-bold text-2xl red-gradient-text">Dashboard</h2>
      </header>

      <main className="flex-1 p-6 overflow-auto">
        {children}
      </main>
    </div>
  );
}
