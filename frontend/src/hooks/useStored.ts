import { useCallback, useEffect, useRef, useState } from "react";
import { appStorage } from "@/services/storage";

type SetStored<T> = (value: T | ((prev: T) => T)) => Promise<T>;

/**
 * Estado persistente com carregamento assíncrono.
 * - Evita sobrescrever storage com `fallback` se o utilizador gravar antes da hidratação terminar.
 * - Após load: se houve edição local antes da hidratação, mantém memória e sincroniza disco (vence o snapshot antigo).
 */
export function useStored<T>(key: string, fallback: T): [T, SetStored<T>, boolean] {
  const [data, setData] = useState<T>(fallback);
  const dataRef = useRef(data);
  dataRef.current = data;

  const hydratedRef = useRef(false);
  const dirtyRef = useRef(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const loaded = await appStorage.get<T>(key);
      if (cancelled) return;

      if (dirtyRef.current) {
        await appStorage.set(key, dataRef.current);
      } else if (loaded != null) {
        dataRef.current = loaded;
        setData(loaded);
      }
      hydratedRef.current = true;
      setHydrated(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [key]);

  const save = useCallback(
    async (updater: T | ((prev: T) => T)) => {
      const prev = dataRef.current;
      const next = typeof updater === "function" ? (updater as (p: T) => T)(prev) : updater;
      dataRef.current = next;
      setData(next);

      if (!hydratedRef.current) {
        dirtyRef.current = true;
        return next;
      }
      await appStorage.set(key, next);
      return next;
    },
    [key]
  );

  return [data, save, hydrated];
}
