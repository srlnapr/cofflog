import type { Metadata } from "next";
import { Suspense } from "react";
import { SaasDashboard, type UserRole } from "@/components/SaasDashboard";

export const metadata: Metadata = {
  title: "Dasbor Traceability — COFFLOG",
  description:
    "Prototipe antarmuka SaaS Waste Traceability System COFFLOG untuk 3 peran pengguna: Admin Hub, Kedai Kopi, dan Pembudidaya Jamur.",
};

interface DasborPageProps {
  searchParams: Promise<{ role?: string }>;
}

async function DasborLoader({
  searchParams,
}: {
  searchParams: Promise<{ role?: string }>;
}) {
  const params = await searchParams;
  const rawRole = params?.role;
  const initialRole: UserRole =
    rawRole === "kedai" || rawRole === "petani" || rawRole === "admin"
      ? rawRole
      : "admin";

  return <SaasDashboard initialRole={initialRole} />;
}

export default function DasborPage({ searchParams }: DasborPageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-bg text-sm font-mono text-text-muted">
          Memuat dasbor COFFLOG...
        </div>
      }
    >
      <DasborLoader searchParams={searchParams} />
    </Suspense>
  );
}
