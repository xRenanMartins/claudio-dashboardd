import { hydrateConstructionStore } from "@/store/constructionStore";
import { colors as C } from "@/shared/theme/colors";
import { useConstructionStore } from "@/store/constructionStore";
import { useEffect, useState, type ReactNode } from "react";

/** Hidrata o store a partir de `appStorage` / localStorage antes de montar a UI. */
export function ConstructionHydrationGate({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        await hydrateConstructionStore();
        if (!cancelled) setReady(true);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Falha ao carregar dados");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return (
      <div style={{ padding: 24, fontFamily: "system-ui", color: C.red }}>
        <strong>Erro ao carregar dados.</strong> {error}
      </div>
    );
  }
  if (!ready) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          fontFamily: "system-ui",
          color: C.text2,
        }}
      >
        Carregando dados…
      </div>
    );
  }
  return <>{children}</>;
}

/** Mantém `cronObra` / `docClienteSel` coerentes quando listas mudam. */
export function StoreEffects() {
  const obras = useConstructionStore((s) => s.obras);
  const clientes = useConstructionStore((s) => s.clientes);
  useEffect(() => {
    useConstructionStore.getState().ensureDefaults();
  }, [obras, clientes]);
  return null;
}
