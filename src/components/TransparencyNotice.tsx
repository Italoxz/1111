"use client";

import { Info } from "lucide-react";
import { C, F } from "@/lib/designTokens";

export function TransparencyNotice() {
  return (
    <div className="mt-5 flex items-start gap-2.5 rounded-xl px-4 py-3" style={{ background: C.surface, border: `1px solid ${C.line}` }}>
      <Info size={15} style={{ color: C.moss, flexShrink: 0, marginTop: 1 }} />
      <p className="text-xs leading-relaxed" style={{ color: C.textMuted }}>
        Esta é uma demonstração <strong style={{ color: C.textPrimary }}>somente de frontend</strong>: os
        valores climáticos e de desmatamento abaixo são dados fixos de exemplo, no mesmo formato dos
        arquivos <code style={{ fontFamily: F.mono }}>.json</code> por município previstos na especificação.
        Numa implantação real, esses arquivos seriam atualizados por rotinas de build a partir de INPE, INMET e IBGE —
        nunca inventados em tempo de execução.
      </p>
    </div>
  );
}