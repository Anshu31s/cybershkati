"use client";

import SummerInternshipPage from "../../../views/SummerInternshipPage";
import { useAppNavigation } from "../../../hooks/useAppNavigation";

export default function SummerClient() {
  const { navigate } = useAppNavigation();
  return <SummerInternshipPage onBackHome={() => navigate("/")} />;
}
