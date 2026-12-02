"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { recordVisitSource } from "@/lib/visit-source";

/** Notes where each visit came from, so schedule and contact requests can include it. */
export function VisitSourceRecorder() {
  const pathname = usePathname();
  useEffect(() => {
    recordVisitSource();
  }, [pathname]);
  return null;
}
