"use client";

import WinterInternshipPage from "../../../views/WinterInternshipPage";
import { useAppNavigation } from "../../../hooks/useAppNavigation";

export default function WinterClient() {
  const { openRegister } = useAppNavigation();
  return <WinterInternshipPage onOpenRegister={openRegister} />;
}
