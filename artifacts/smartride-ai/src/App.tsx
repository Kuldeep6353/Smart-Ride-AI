import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Onboarding from "@/pages/Onboarding";
import CustomerDashboard from "@/pages/CustomerDashboard";
import DriverDashboard from "@/pages/DriverDashboard";

const queryClient = new QueryClient();

type Screen = "onboarding" | "customer" | "driver";

function AppContent() {
  const [screen, setScreen] = useState<Screen>("onboarding");

  const handleRoleSelect = (role: "customer" | "driver") => {
    setScreen(role);
  };

  const handleBack = () => {
    setScreen("onboarding");
  };

  if (screen === "customer") {
    return <CustomerDashboard onBack={handleBack} />;
  }

  if (screen === "driver") {
    return <DriverDashboard onBack={handleBack} />;
  }

  return <Onboarding onRoleSelect={handleRoleSelect} />;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppContent />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
