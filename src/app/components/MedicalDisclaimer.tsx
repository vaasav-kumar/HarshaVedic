import { Info } from "lucide-react";
import { MEDICAL_DISCLAIMER } from "../config/seo";

export function MedicalDisclaimer() {
  return (
    <aside
      aria-label="Medical disclaimer"
      className="mt-10 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900"
    >
      <Info size={18} className="mt-0.5 flex-shrink-0 text-amber-700" />
      <p>
        <span className="font-semibold">Medical disclaimer: </span>
        {MEDICAL_DISCLAIMER}
      </p>
    </aside>
  );
}
