"use client";

import { useState, useMemo } from "react";
import { Info } from "lucide-react";
import { C, F, FONT_IMPORT } from "@/lib/designTokens";
import { MUNICIPIOS, MESES_HIST, MESES_PROJ, ESTADOS_AMAZONIA, UFAmazonia, municipiosDoEstado, type Municipio } from "@/data/municipios";
import { construirSerie, classificarRisco, RiscoIncendio, PontoSerie } from "@/lib/domain";
import { MapLibreMap } from "@/components/MapLibreMap";
import { FireRiskPanel } from "@/components/FireRiskPanel";
import { DeforestationChart } from "@/components/DeforestationChart";
import { StateSelector } from "@/components/StateSelector";
import { SemDados } from "@/components/SemDados";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function GeoFuturePage() {
  const [uf, setUf] = useState<UFAmazonia>("PA");
  const [munId, setMunId] = useState("1500602");
  const [inmetOff, setInmetOff] = useState(false);
  const [inpeOff, setInpeOff] = useState(false);

  const municipiosDoEstadoAtual = useMemo(() => municipiosDoEstado(uf), [uf]);

  const municipio = useMemo(() => MUNICIPIOS.find((m) => m.id === munId) || null, [munId]);

  const semDados = munId.startsWith("sem-");

  const risco = useMemo(() => (municipio ? classificarRisco(municipio.temp, municipio.umid) : null), [municipio]);

  const serie = useMemo(() => (municipio ? construirSerie(municipio.historico) : []), [municipio]);

  const cobertura = useMemo(() => {
    const m: Record<string, number> = {};
    MUNICIPIOS.forEach((mu) => { m[mu.uf] = (m[mu.uf] || 0) + 1; });
    return m;
  }, []);

  function selecionarEstado(novaUf: UFAmazonia) {
    setUf(novaUf);
    const primeiro = MUNICIPIOS.find((m) => m.uf === novaUf);
    setMunId(primeiro ? primeiro.id : `sem-${novaUf}`);
  }

  const municipiosMap = useMemo(() => {
    if (!municipio) return [];
    const coords: [number, number] = [municipio.coordenadas.lon, municipio.coordenadas.lat];
    return [{
      type: "Feature" as const,
      geometry: { type: "Point" as const, coordinates: coords },
      properties: { id: municipio.id, nome: municipio.nome, uf: municipio.uf },
    }];
  }, [municipio]);

  return (
    <>
      <style>{FONT_IMPORT}</style>
      <style jsx>{`
        select { color-scheme: dark; }
        ::selection { background: ${C.ember}; color: ${C.canvas}; }
      `}</style>

      <div className="mx-auto max-w-6xl px-5 py-8 md:px-8 md:py-10">
        <Header />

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

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4 flex flex-col gap-4">
            <StateSelector
              uf={uf}
              municipiosDoEstado={municipiosDoEstadoAtual}
              munId={munId}
              inmetOff={inmetOff}
              inpeOff={inpeOff}
              onSelectEstado={selecionarEstado}
              onSelectMunicipio={setMunId}
              onToggleInmet={setInmetOff}
              onToggleInpe={setInpeOff}
            />

            <MapLibreMap
              ufSelecionada={uf}
              municipios={municipiosMap}
              onSelectEstado={selecionarEstado}
              onSelectMunicipio={setMunId}
            />
          </div>

          <div className="lg:col-span-8 flex flex-col gap-6">
            {semDados ? (
              <SemDados />
            ) : (
              <>
                <FireRiskPanel municipio={municipio ? { nome: municipio.nome, uf: municipio.uf, temp: municipio.temp, umid: municipio.umid, vento: municipio.vento } : null} risco={risco} inmetOff={inmetOff} />
                <DeforestationChart serie={serie} municipio={municipio ? { focos: municipio.focos, chuva: municipio.chuva, nome: municipio.nome, uf: municipio.uf } : null} inpeOff={inpeOff} />
              </>
            )}
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
}