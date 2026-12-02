"use client";

import ProgramsHomePage from "../views/ProgramsHomePage";
import { useAppNavigation } from "../hooks/useAppNavigation";

export default function HomeClient() {
  const { navigate, openRegister } = useAppNavigation();
  return <ProgramsHomePage onNavigate={navigate} onOpenRegister={openRegister} />;
}
