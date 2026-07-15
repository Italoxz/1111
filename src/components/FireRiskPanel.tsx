"use client";

import { Flame, Thermometer, Droplets, Wind, XCircle } from "lucide-react";
import { C, F } from "@/lib/designTokens";
import { RiscoIncendio } from "@/lib/domain";

interface FireRiskPanelProps {
  municipio: {
    nome: string;
    uf: string;
    temp: number;
    umid: number;
    vento: number;
  } | null;
  risco: RiscoIncendio | null;
  inmetOff: boolean;
}

export function FireRiskPanel({ municipio, risco, inmetOff }: FireRiskPanelProps) {
  if (!municipio || !risco) return null;

  return (
    <section className="rounded-2xl p-5" style={{ background: C.surface, border: `1px solid ${C.line}` }}>
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-wide" style={{ color: C.textFaint, fontFamily: F.mono }}>
            <Flame size={13} /> Índice de risco de incêndio
          </div>
          <h2 className="mt-1 text-lg" style={{ fontFamily: F.display, fontWeight: 700 }}>
            {municipio.nome} — {municipio.uf}
          </h2>
        </div>
        <span className="text-[10px]" style={{ color: C.textFaint, fontFamily: F.mono }}>
          fórmula FWI simplificada
        </span>
      </div>

      {inmetOff ? (
        <ApiIndisponivel orgao="INMET" />
      ) : (
        <>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Metric icon={Thermometer} label="Temperatura" value={municipio.temp} unit="°C" />
            <Metric icon={Droplets} label="Umidade relativa" value={municipio.umid} unit="%" />
            <Metric icon={Wind} label="Vento" value={municipio.vento} unit="km/h" />
          </div>

          <div className="mt-4 flex items-center gap-3 rounded-xl p-4" style={{ background: risco.fundo, border: `1px solid ${risco.cor}` }}>
            <span className="rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide" style={{ background: risco.cor, color: C.canvas, fontFamily: F.mono }}>
              {risco.nivel}
            </span>
            <p className="text-sm leading-relaxed" style={{ color: C.textPrimary }}>{risco.msg}</p>
          </div>
        </>
      )}
    </section>
  );
}

function Metric({ icon: Icon, label, value, unit }: { icon: React.ComponentType<{ size?: number }>; label: string; value: number; unit: string }) {
  return (
    <div className="flex flex-1 flex-col gap-1 rounded-xl px-3 py-2.5" style={{ background: C.surfaceAlt, border: `1px solid ${C.line}` }}>
      <div className="flex items-center gap-1.5" style={{ color: C.textFaint }}>
        <Icon size={12} />
        <span className="text-xs" style={{ fontFamily: F.body }}>{label}</span>
      </div>
      <div style={{ fontFamily: F.mono, color: C.textPrimary }} className="text-lg font-medium">
        {value}
        <span className="text-xs ml-0.5" style={{ color: C.textFaint }}>{unit}</span>
      </div>
    </div>
  );
}

function ApiIndisponivel({ orgao }: { orgao: string }) {
  return (
    <div className="mt-4 flex items-start gap-3 rounded-xl p-4" style={{ background: C.redSoft, border: `1px solid ${C.red}` }}>
      <XCircle size={18} style={{ color: C.red, flexShrink: 0, marginTop: 2 }} />
      <p className="text-sm leading-relaxed" style={{ color: C.textPrimary, fontFamily: F.body }}>
        Não foi possível conectar com a API do órgão oficial <strong>{orgao}</strong> no momento.
        Tente novamente mais tarde.
      </p>
    </div>
  );
}