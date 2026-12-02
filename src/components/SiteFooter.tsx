"use client";

import { useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import Footer from "./Footer";
import ScrollReveal from "./ScrollReveal";

export default function SiteFooter() {
  const pathname = usePathname();
  const router = useRouter();

  // Hide on admin
  if (pathname?.startsWith("/csfadmin")) return null;

  const isWinter = pathname === "/internships/winter-2026";
  const isSummer = pathname === "/internships/summer-45-day";
  const isRegister = pathname === "/register" || pathname === "/apply";

  const navigate = useCallback(
    (path: string) => {
      if (pathname !== path) router.push(path);
      window.scrollTo({ top: 0, behavior: "auto" });
    },
    [pathname, router],
  );

  const footerAction = isRegister
    ? null
    : isWinter
      ? () => navigate("/register")
      : isSummer
        ? () => navigate("/internships/winter-2026")
        : null;

  const programContext = isWinter ? "winter" : isSummer ? "summer" : "general";

  return (
    <ScrollReveal>
      <Footer
        onOpenRegister={footerAction}
        actionLabel={isSummer ? "Explore Winter Internship" : null}
        programContext={programContext}
      />
    </ScrollReveal>
  );
}
