"use client";

import React, { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { RegistrationProvider } from "../context/RegistrationContext";

export default function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.location.hash) {
      const section = window.location.hash.slice(1);
      window.setTimeout(
        () => document.getElementById(section)?.scrollIntoView({ behavior: "auto" }),
        100,
      );
    }
  }, []);

  return (
    <RegistrationProvider>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </RegistrationProvider>
  );
}
