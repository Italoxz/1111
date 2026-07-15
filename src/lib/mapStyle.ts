import { C, F } from "@/lib/designTokens";
import type { StyleSpecification } from "maplibre-gl";

export function createMapStyle(ufSelecionada: string, pmtilesAvailable: boolean = true): StyleSpecification {
  const sources: StyleSpecification["sources"] = {
    municipios: {
      type: "geojson",
      data: { type: "FeatureCollection", features: [] },
    },
  };

  if (pmtilesAvailable) {
    sources.estados = {
      type: "vector",
      url: "/tiles/amazonia.pmtiles",
    };
  } else {
    sources.estados = {
      type: "geojson",
      data: { type: "FeatureCollection", features: [] },
    };
  }

  const layers: StyleSpecification["layers"] = [
    { id: "background", type: "background", paint: { "background-color": C.canvas } },
    {
      id: "estados-fill",
      type: "fill",
      source: "estados",
      ...(pmtilesAvailable ? { "source-layer": "estados" } : {}),
      paint: {
        "fill-color": [
          "case",
          ["==", ["get", "SIGLA_UF"], ufSelecionada],
          C.ember,
          C.surfaceAlt,
        ],
        "fill-opacity": 0.55,
        "fill-outline-color": C.line,
      },
    },
    {
      id: "estados-border",
      type: "line",
      source: "estados",
      ...(pmtilesAvailable ? { "source-layer": "estados" } : {}),
      paint: { "line-color": C.line, "line-width": 1.5 },
    },
    {
      id: "estados-labels",
      type: "symbol",
      source: "estados",
      ...(pmtilesAvailable ? { "source-layer": "estados" } : {}),
      layout: {
        "text-field": ["get", "SIGLA_UF"],
        "text-font": ["IBM Plex Mono"],
        "text-size": 11,
      },
      paint: { "text-color": C.textMuted, "text-halo-color": C.canvas, "text-halo-width": 1 },
    },
    {
      id: "municipios-points",
      type: "circle",
      source: "municipios",
      paint: {
        "circle-radius": 5,
        "circle-color": C.moss,
        "circle-stroke-width": 1,
        "circle-stroke-color": C.canvas,
      },
    },
  ];

  return {
    version: 8,
    glyphs: "https://fonts.openmaptiles.org/{fontstack}/{range}.pbf",
    sources,
    layers,
  };
}

export const MAP_INITIAL_VIEW = {
  center: [-55, -5] as [number, number],
  zoom: 3.5,
  maxBounds: [-80, -25, -35, 6] as [number, number, number, number],
};