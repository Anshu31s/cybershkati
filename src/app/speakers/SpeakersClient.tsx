"use client";

import SpeakersPage from "../../components/SpeakersPage";
import { useAppNavigation } from "../../hooks/useAppNavigation";

export default function SpeakersClient() {
  const { openRegister } = useAppNavigation();
  return <SpeakersPage onOpenRegister={openRegister} />;
}
