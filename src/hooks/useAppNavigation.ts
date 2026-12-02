"use client";

import { useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";

export function useAppNavigation() {
  const pathname = usePathname();
  const router = useRouter();

  const navigate = useCallback(
    (path: string, section: string | null = null) => {
      const target = path === "home" ? "/" : path;
      if (pathname !== target) router.push(target);
      if (section) {
        window.setTimeout(
          () => document.getElementById(section)?.scrollIntoView({ behavior: "auto" }),
          80,
        );
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    },
    [pathname, router],
  );

  const openRegister = useCallback(() => navigate("/register"), [navigate]);

  return { pathname, router, navigate, openRegister };
}
