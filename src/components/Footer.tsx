"use client";

import { CheckCircle2 } from "lucide-react";
import { C, F } from "@/lib/designTokens";

export function Footer() {
  return (
    <footer className="mt-10 border-t pt-6" style={{ borderColor: C.line }}>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <h3 className="text-xs uppercase tracking-wide" style={{ color: C.textFaint, fontFamily: F.mono }}>Fontes oficiais integradas</h3>
          <ol className="mt-2 flex flex-col gap-1.5 text-xs" style={{ color: C.textMuted }}>
            <li><strong style={{ color: C.textPrimary }}>1. INPE (BDQueimadas)</strong> — focos ativos de incêndio</li>
            <li><strong style={{ color: C.textPrimary }}>2. INPE (TerraBrasilis/DETER)</strong> — polígonos de alertas de desmatamento</li>
            <li><strong style={{ color: C.textPrimary }}>3. INMET</strong> — temperatura, umidade e vento em tempo real</li>
          </ol>
        </div>
        <div>
          <h3 className="text-xs uppercase tracking-wide" style={{ color: C.textFaint, fontFamily: F.mono }}>Stack (referência da especificação)</h3>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {["Next.js 14+", "TypeScript", "Tailwind CSS", "MapLibre GL JS", "Recharts", "Vercel Edge"].map((t) => (
              <span key={t} className="rounded-full px-2.5 py-1 text-[11px]" style={{ background: C.surfaceAlt, border: `1px solid ${C.line}`, color: C.textFaint, fontFamily: F.mono }}>
                {t}
              </span>
            ))}
          </div>
          <p className="mt-2 text-[11px] leading-relaxed" style={{ color: C.textFaint }}>
            Este protótipo roda 100% no cliente com dados locais; o mapa vetorial (MapLibre) usa tiles PMTiles estáticos servidos pelo Vercel, sem dependência de Cloudflare R2.
          </p>
        </div>
      </div>
      <div className="mt-6 flex items-center gap-2 text-[11px]" style={{ color: C.textFaint }}>
        <CheckCircle2 size={12} style={{ color: C.moss }} />
        Sem campos de busca livres · sem simulação de dados ausentes · erros sempre exibidos, nunca mascarados.
      </div>
    </footer>
  );
}