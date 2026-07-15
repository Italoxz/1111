"use client";

import { TrendingUp, Flame, CloudRain, AlertTriangle, XCircle, Info } from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine,
} from "recharts";
import { C, F } from "@/lib/designTokens";
import { PontoSerie } from "@/lib/domain";

interface DeforestationChartProps {
  serie: PontoSerie[];
  municipio: { focos: number; chuva: number; nome: string; uf: string } | null;
  inpeOff: boolean;
}

export function DeforestationChart({ serie, municipio, inpeOff }: DeforestationChartProps) {
  if (!municipio) return null;

  return (
    <section className="rounded-2xl p-5" style={{ background: C.surface, border: `1px solid ${C.line}` }}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wide" style={{ color: C.textFaint, fontFamily: F.mono }}>
          <TrendingUp size={13} /> Tendência de desmatamento
        </div>
        <span className="text-[10px]" style={{ color: C.textFaint, fontFamily: F.mono }}>
          regressão linear · DETER/INPE
        </span>
      </div>

      {inpeOff ? (
        <ApiIndisponivel orgao="INPE" />
      ) : (
        <>
          <div className="mt-3 flex items-center gap-4 text-xs" style={{ color: C.textMuted }}>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-0.5 w-4" style={{ background: C.moss }} /> observado
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-0.5 w-4 border-t border-dashed" style={{ borderColor: C.ember }} /> extrapolação matemática
            </span>
          </div>

          <div className="mt-2 h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={serie} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid stroke={C.lineSoft} strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="mes" stroke={C.textFaint} tick={{ fontFamily: F.mono, fontSize: 11 }} axisLine={{ stroke: C.line }} tickLine={false} />
                <YAxis stroke={C.textFaint} tick={{ fontFamily: F.mono, fontSize: 11 }} axisLine={false} tickLine={false} unit=" km²" width={64} />
                <Tooltip
                  contentStyle={{ background: C.surfaceAlt, border: `1px solid ${C.line}`, borderRadius: 8, fontFamily: F.mono, fontSize: 12 }}
                  labelStyle={{ color: C.textMuted }}
                />
                <ReferenceLine x={serie.findIndex(s => s.real !== null && s.projetado !== null)} stroke={C.line} strokeDasharray="2 3" />
                <Line type="monotone" dataKey="real" stroke={C.moss} strokeWidth={2.5} dot={{ r: 3, fill: C.moss }} connectNulls />
                <Line type="monotone" dataKey="projetado" stroke={C.ember} strokeWidth={2.5} strokeDasharray="6 4" dot={{ r: 3, fill: C.ember }} connectNulls />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <p className="mt-2 text-xs italic leading-relaxed" style={{ color: C.textFaint }}>
            Os valores futuros não representam uma certeza física, mas sim uma extrapolação matemática
            baseada no ritmo dos meses anteriores.
          </p>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Metric icon={Flame} label="Focos de queimada (ano)" value={municipio.focos} unit="" />
            <Metric icon={CloudRain} label="Chuva média histórica" value={municipio.chuva} unit="mm" />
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