"use client";

import RegistrationPage from "../../views/RegistrationPage";
import { useAppNavigation } from "../../hooks/useAppNavigation";

export default function RegisterClient() {
  const { navigate } = useAppNavigation();
  return <RegistrationPage onNavigate={navigate} />;
}
