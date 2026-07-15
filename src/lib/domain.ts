import { MESES_HIST, MESES_PROJ } from "@/data/municipios";

export interface PontoSerie {
  mes: string;
  real: number | null;
  projetado: number | null;
}

export interface RiscoIncendio {
  nivel: "Crítico" | "Atenção" | "Baixo";
  cor: string;
  fundo: string;
  msg: string;
}

function regressaoLinear(pontos: { x: number; y: number }[]) {
  const n = pontos.length;
  const sx = pontos.reduce((a, p) => a + p.x, 0);
  const sy = pontos.reduce((a, p) => a + p.y, 0);
  const sxy = pontos.reduce((a, p) => a + p.x * p.y, 0);
  const sxx = pontos.reduce((a, p) => a + p.x * p.x, 0);
  const den = n * sxx - sx * sx;
  const a = den !== 0 ? (n * sxy - sx * sy) / den : 0;
  const b = (sy - a * sx) / n;
  return { a, b };
}

export function construirSerie(historico: number[]): PontoSerie[] {
  const pontos = historico.map((y, x) => ({ x, y }));
  const { a, b } = regressaoLinear(pontos);
  const serie: PontoSerie[] = historico.map((y, i) => ({
    mes: MESES_HIST[i],
    real: y,
    projetado: i === historico.length - 1 ? y : null,
  }));
  MESES_PROJ.forEach((label, idx) => {
    const x = historico.length + idx;
    serie.push({ mes: label, real: null, projetado: Math.max(0, +(a * x + b).toFixed(1)) });
  });
  return serie;
}

export function classificarRisco(temp: number, umid: number): RiscoIncendio {
  if (umid < 20 && temp > 35) {
    return {
      nivel: "Crítico",
      cor: C.red,
      fundo: C.redSoft,
      msg: "Risco extremo de propagação de fogo nas próximas 48h devido à baixa umidade severa.",
    };
  }
  if (umid < 30 || temp > 32) {
    return {
      nivel: "Atenção",
      cor: C.yellow,
      fundo: C.yellowSoft,
      msg: "Condições climáticas propícias para focos de calor. Monitore a região.",
    };
  }
  return {
    nivel: "Baixo",
    cor: C.green,
    fundo: C.greenSoft,
    msg: "Condições meteorológicas dentro da média de segurança para a região.",
  };
}

const C = {
  red: "#D9584F",
  redSoft: "rgba(217,88,79,0.16)",
  yellow: "#E0B84B",
  yellowSoft: "rgba(224,184,75,0.16)",
  green: "#6AA84F",
  greenSoft: "rgba(106,168,79,0.16)",
};