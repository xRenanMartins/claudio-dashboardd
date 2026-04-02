import { ClienteDetalheModal } from "@/app/modals/ClienteDetalheModal";
import { FormModals } from "@/app/modals/FormModals";
import { ObraDetalheModal } from "@/app/modals/ObraDetalheContent";
import { useConstructionStore } from "@/store/constructionStore";
import { useShallow } from "zustand/react/shallow";

export function AppModals() {
  const { mObDet, setMObDet, mClDet, setMClDet } = useConstructionStore(
    useShallow((s) => ({
      mObDet: s.mObDet,
      setMObDet: s.setMObDet,
      mClDet: s.mClDet,
      setMClDet: s.setMClDet,
    }))
  );
  return (
    <>
      <ObraDetalheModal open={!!mObDet} obraResumo={mObDet} onClose={() => setMObDet(null)} />
      <ClienteDetalheModal open={!!mClDet} cliente={mClDet} onClose={() => setMClDet(null)} />
      <FormModals />
    </>
  );
}
