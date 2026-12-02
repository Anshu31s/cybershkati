"use client";

import AgendaPage from "../../components/AgendaPage";
import { useAppNavigation } from "../../hooks/useAppNavigation";

export default function AgendaClient() {
  const { navigate, openRegister } = useAppNavigation();
  return <AgendaPage onNavigate={navigate} onOpenRegister={openRegister} />;
}
