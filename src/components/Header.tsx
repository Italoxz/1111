"use client";

import { Satellite } from "lucide-react";
import { C, F, FONT_IMPORT } from "@/lib/designTokens";

export function Header() {
  return (
    <header className="flex flex-col gap-4 border-b pb-6 md:flex-row md:items-end md:justify-between" style={{ borderColor: C.line }}>
      <div>
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest" style={{ color: C.moss, fontFamily: F.mono }}>
          <Satellite size={13} />
          Amazônia Legal · Monitoramento Ambiental
        </div>
        <h1 className="mt-2 text-3xl md:text-4xl" style={{ fontFamily: F.display, fontWeight: 800, letterSpacing: "-0.01em" }}>
          GeoFuture
        </h1>
        <p className="mt-1 max-w-lg text-sm" style={{ color: C.textMuted }}>
          Risco de incêndio e tendência de desmatamento por município, calculados
          inteiramente no navegador a partir de matemática determinística — sem IA generativa, sem banco de dados.
        </p>
      </div>
      <div className="flex flex-col items-start gap-2 md:items-end">
        <span className="rounded-full px-3 py-1 text-xs" style={{ background: C.surfaceAlt, border: `1px solid ${C.line}`, color: C.textFaint, fontFamily: F.mono }}>
          protótipo · somente frontend
        </span>
      </div>
      <style jsx>{`
        ${FONT_IMPORT}
        select {{}}
        select { color-scheme: dark; }
        ::selection { background: ${C.ember}; color: ${C.canvas}; }
      `}</style>
    </header>
  );
}