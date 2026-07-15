"use client";

import { MapPin, Layers, Radio, AlertTriangle } from "lucide-react";
import { C, F } from "@/lib/designTokens";
import { ESTADOS_AMAZONIA, UFAmazonia } from "@/data/municipios";
import { Toggle } from "./Toggle";

interface StateSelectorProps {
  uf: UFAmazonia;
  municipiosDoEstado: { id: string; nome: string }[];
  munId: string;
  inmetOff: boolean;
  inpeOff: boolean;
  onSelectEstado: (uf: UFAmazonia) => void;
  onSelectMunicipio: (id: string) => void;
  onToggleInmet: (v: boolean) => void;
  onToggleInpe: (v: boolean) => void;
}

export function StateSelector({
  uf,
  municipiosDoEstado,
  munId,
  inmetOff,
  inpeOff,
  onSelectEstado,
  onSelectMunicipio,
  onToggleInmet,
  onToggleInpe,
}: StateSelectorProps) {
  const estadosComCobertura = ESTADOS_AMAZONIA.filter(e => municipiosDoEstado.length > 0 || uf === e.uf);

  return (
    <div className="rounded-2xl p-4 flex flex-col gap-3" style={{ background: C.surface, border: `1px solid ${C.line}` }}>
      <div className="flex items-center gap-2 text-xs uppercase tracking-wide" style={{ color: C.textFaint, fontFamily: F.mono }}>
        <MapPin size={13} /> Seleção guiada
      </div>

      <label className="flex flex-col gap-1 text-xs" style={{ color: C.textFaint }}>
        Estado
        <select
          value={uf}
          onChange={(e) => onSelectEstado(e.target.value as UFAmazonia)}
          className="rounded-lg px-3 py-2 text-sm"
          style={{ background: C.surfaceAlt, border: `1px solid ${C.line}`, color: C.textPrimary, fontFamily: F.body }}
        >
          {ESTADOS_AMAZONIA.map((e) => (
            <option key={e.uf} value={e.uf}>{e.nome} ({e.uf})</option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1 text-xs" style={{ color: C.textFaint }}>
        Município
        <select
          value={munId}
          onChange={(e) => onSelectMunicipio(e.target.value)}
          className="rounded-lg px-3 py-2 text-sm"
          style={{ background: C.surfaceAlt, border: `1px solid ${C.line}`, color: C.textPrimary, fontFamily: F.body }}
        >
          {municipiosDoEstado.map((m) => (
            <option key={m.id} value={m.id}>{m.nome}</option>
          ))}
          <option value={`sem-${uf}`}>Outro município (dados não consolidados)</option>
        </select>
      </label>

      <p className="text-[11px] leading-relaxed" style={{ color: C.textFaint }}>
        Navegação restrita a menus oficiais de Estado/Município — sem campos de texto livre,
        impossibilitando entradas inválidas.
      </p>

      <div className="rounded-2xl p-4 flex flex-col gap-2" style={{ background: C.surface, border: `1px solid ${C.line}` }}>
        <div className="flex items-center gap-2 text-xs uppercase tracking-wide" style={{ color: C.textFaint, fontFamily: F.mono }}>
          <Radio size={13} /> Simular falhas de API
        </div>
        <Toggle checked={inmetOff} onChange={onToggleInmet} label="INMET indisponível" icon={AlertTriangle} />
        <Toggle checked={inpeOff} onChange={onToggleInpe} label="INPE indisponível" icon={AlertTriangle} />
      </div>
    </div>
  );
}