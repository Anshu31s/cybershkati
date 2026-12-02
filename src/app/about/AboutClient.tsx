"use client";

import AboutPage from "../../components/AboutPage";
import { useAppNavigation } from "../../hooks/useAppNavigation";

export default function AboutClient() {
  const { navigate, openRegister } = useAppNavigation();
  return <AboutPage onOpenRegister={openRegister} onNavigate={navigate} />;
}
