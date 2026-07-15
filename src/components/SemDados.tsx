"use client";

import { ShieldOff } from "lucide-react";
import { C, F } from "@/lib/designTokens";

export function SemDados() {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-xl p-8 text-center" style={{ background: C.surfaceAlt, border: `1px dashed ${C.line}` }}>
      <ShieldOff size={22} style={{ color: C.textFaint }} />
      <p style={{ color: C.textMuted, fontFamily: F.body }} className="text-sm max-w-xs">
        Dados históricos não consolidados para este município.
      </p>
    </div>
  );
}