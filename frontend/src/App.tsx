import { AppShell } from "@/app/AppShell";
import { AppErrorBoundary } from "@/app/AppErrorBoundary";
import { ConstructionHydrationGate, StoreEffects } from "@/app/ConstructionBootstrap";
import { AppModals } from "@/app/modals/AppModals";

export default function App() {
  return (
    <AppErrorBoundary>
      <ConstructionHydrationGate>
        <StoreEffects />
        <AppShell />
        <AppModals />
      </ConstructionHydrationGate>
    </AppErrorBoundary>
  );
}
