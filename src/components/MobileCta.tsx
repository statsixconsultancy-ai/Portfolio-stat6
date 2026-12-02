"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function MobileCta() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 p-3 sm:hidden" style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>
      <Link href="/contact" className="btn btn-primary w-full justify-center shadow-2xl">
        Discuss Your Project
      </Link>
    </div>
  );
}
