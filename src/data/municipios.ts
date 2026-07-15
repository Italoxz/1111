export interface Municipio {
  id: string;
  nome: string;
  uf: string;
  coordenadas: { lat: number; lon: number };
  historico: number[];
  focos: number;
  chuva: number;
  temp: number;
  umid: number;
  vento: number;
}

export const MUNICIPIOS: Municipio[] = [
  { id: "1500602", nome: "Altamira", uf: "PA", coordenadas: { lat: -3.20, lon: -52.21 }, historico: [12.4, 13.1, 14.0, 14.9, 15.8, 16.9], focos: 342, chuva: 120, temp: 38, umid: 18, vento: 14 },
  { id: "1505536", nome: "Novo Progresso", uf: "PA", coordenadas: { lat: -7.13, lon: -55.39 }, historico: [8.2, 8.6, 8.9, 9.5, 9.8, 10.4], focos: 210, chuva: 95, temp: 33, umid: 25, vento: 11 },
  { id: "1504208", nome: "Marabá", uf: "PA", coordenadas: { lat: -5.37, lon: -49.12 }, historico: [5.1, 5.0, 5.3, 5.2, 5.4, 5.3], focos: 88, chuva: 160, temp: 29, umid: 55, vento: 9 },
  { id: "1302603", nome: "Manicoré", uf: "AM", coordenadas: { lat: -5.81, lon: -61.30 }, historico: [6.7, 7.0, 7.4, 7.9, 8.5, 9.0], focos: 150, chuva: 140, temp: 31, umid: 28, vento: 8 },
  { id: "1300292", nome: "Apuí", uf: "AM", coordenadas: { lat: -7.19, lon: -59.90 }, historico: [4.0, 4.1, 3.9, 4.2, 4.0, 4.1], focos: 60, chuva: 175, temp: 27, umid: 60, vento: 7 },
  { id: "1200401", nome: "Rio Branco", uf: "AC", coordenadas: { lat: -9.97, lon: -67.81 }, historico: [3.2, 3.4, 3.3, 3.6, 3.8, 4.0], focos: 95, chuva: 130, temp: 34, umid: 22, vento: 10 },
  { id: "5103254", nome: "Colniza", uf: "MT", coordenadas: { lat: -9.32, lon: -59.10 }, historico: [20.1, 21.5, 23.0, 24.8, 26.5, 28.7], focos: 410, chuva: 80, temp: 36, umid: 15, vento: 16 },
  { id: "1100205", nome: "Porto Velho", uf: "RO", coordenadas: { lat: -8.76, lon: -63.90 }, historico: [9.0, 9.2, 9.1, 9.4, 9.3, 9.5], focos: 130, chuva: 150, temp: 30, umid: 45, vento: 9 },
  { id: "1721000", nome: "Palmas", uf: "TO", coordenadas: { lat: -10.18, lon: -48.33 }, historico: [2.5, 2.6, 2.4, 2.7, 2.6, 2.8], focos: 40, chuva: 110, temp: 33, umid: 35, vento: 12 },
  { id: "2100055", nome: "Açailândia", uf: "MA", coordenadas: { lat: -4.95, lon: -47.50 }, historico: [3.0, 3.2, 3.1, 3.4, 3.3, 3.6], focos: 70, chuva: 145, temp: 31, umid: 38, vento: 8 },
  { id: "2102309", nome: "Buriticupu", uf: "MA", coordenadas: { lat: -4.19, lon: -46.42 }, historico: [4.4, 4.6, 4.9, 5.3, 5.6, 6.0], focos: 105, chuva: 125, temp: 34, umid: 27, vento: 9 },
];

export const MESES_HIST = ["Fev", "Mar", "Abr", "Mai", "Jun", "Jul"];
export const MESES_PROJ = ["Ago", "Set", "Out"];

export const ESTADOS_AMAZONIA = [
  { uf: "AC", nome: "Acre", codigo: "12", col: 1, row: 2 },
  { uf: "AM", nome: "Amazonas", codigo: "13", col: 2, row: 2 },
  { uf: "AP", nome: "Amapá", codigo: "16", col: 4, row: 1 },
  { uf: "MA", nome: "Maranhão", codigo: "21", col: 5, row: 2 },
  { uf: "MT", nome: "Mato Grosso", codigo: "51", col: 3, row: 3 },
  { uf: "PA", nome: "Pará", codigo: "15", col: 3, row: 2 },
  { uf: "RO", nome: "Rondônia", codigo: "11", col: 2, row: 3 },
  { uf: "RR", nome: "Roraima", codigo: "14", col: 2, row: 1 },
  { uf: "TO", nome: "Tocantins", codigo: "17", col: 4, row: 3 },
] as const;

export type UFAmazonia = (typeof ESTADOS_AMAZONIA)[number]["uf"];

export const UF_TO_CODIGO: Record<UFAmazonia, string> = {
  AC: "12", AM: "13", AP: "16", MA: "21", MT: "51", PA: "15", RO: "11", RR: "14", TO: "17",
};

export const CODIGO_TO_UF: Record<string, UFAmazonia> = {
  "12": "AC", "13": "AM", "16": "AP", "21": "MA", "51": "MT", "15": "PA", "11": "RO", "14": "RR", "17": "TO",
};

export function municipiosDoEstado(uf: UFAmazonia): Pick<Municipio, "id" | "nome" | "uf" | "coordenadas">[] {
  return MUNICIPIOS.filter((m) => m.uf === uf).map(({ id, nome, uf, coordenadas }) => ({ id, nome, uf, coordenadas }));
}