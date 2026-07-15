"use client";

import { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { createMapStyle, MAP_INITIAL_VIEW } from "@/lib/mapStyle";
import { C } from "@/lib/designTokens";
import { UFAmazonia } from "@/data/municipios";

interface MunicipioFeature {
  type: "Feature";
  geometry: { type: "Point"; coordinates: [number, number] };
  properties: { id: string; nome: string; uf: string };
}

interface MapLibreMapProps {
  ufSelecionada: UFAmazonia;
  municipios: MunicipioFeature[];
  onSelectEstado: (uf: UFAmazonia) => void;
  onSelectMunicipio: (id: string) => void;
}

export function MapLibreMap({
  ufSelecionada,
  municipios,
  onSelectEstado,
  onSelectMunicipio,
}: MapLibreMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const ufRef = useRef(ufSelecionada);
  const municipiosRef = useRef(municipios);
  const [pmtilesAvailable, setPmtilesAvailable] = useState(true);

  ufRef.current = ufSelecionada;
  municipiosRef.current = municipios;

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    // Check if PMTiles file exists (will 404 if not generated)
    const checkPmtiles = async () => {
      try {
        const res = await fetch("/tiles/amazonia.pmtiles", { method: "HEAD" });
        setPmtilesAvailable(res.ok);
      } catch {
        setPmtilesAvailable(false);
      }
    };
    checkPmtiles();

    const style = createMapStyle(ufSelecionada, pmtilesAvailable);
    
    const map = new maplibregl.Map({
      container: containerRef.current,
      style,
      center: MAP_INITIAL_VIEW.center,
      zoom: MAP_INITIAL_VIEW.zoom,
      maxBounds: MAP_INITIAL_VIEW.maxBounds,
      attributionControl: false,
    });

    map.addControl(new maplibregl.NavigationControl({ visualizePitch: false }), "top-right");
    map.addControl(
      new maplibregl.ScaleControl({ maxWidth: 120, unit: "metric" }),
      "bottom-right"
    );

    map.on("load", () => {
      updateMunicipiosLayer(map);
      setupEventListeners(map);
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;

    map.setPaintProperty("estados-fill", "fill-color", [
      "case",
      ["==", ["get", "SIGLA_UF"], ufSelecionada],
      C.ember,
      C.surfaceAlt,
    ]);

    updateMunicipiosLayer(map);
  }, [ufSelecionada, municipios]);

  function updateMunicipiosLayer(map: maplibregl.Map) {
    const source = map.getSource("municipios") as maplibregl.GeoJSONSource;
    if (source) {
      source.setData({
        type: "FeatureCollection",
        features: municipiosRef.current,
      });
    }
  }

  function setupEventListeners(map: maplibregl.Map) {
    map.on("click", "estados-fill", (e) => {
      const feature = e.features?.[0];
      if (feature?.properties?.SIGLA_UF) {
        onSelectEstado(feature.properties.SIGLA_UF);
      }
    });

    map.on("click", "municipios-points", (e) => {
      const feature = e.features?.[0];
      if (feature?.properties?.id) {
        onSelectMunicipio(feature.properties.id);
      }
    });

    map.on("mouseenter", "estados-fill", () => {
      map.getCanvas().style.cursor = "pointer";
    });
    map.on("mouseleave", "estados-fill", () => {
      map.getCanvas().style.cursor = "";
    });
    map.on("mouseenter", "municipios-points", () => {
      map.getCanvas().style.cursor = "pointer";
    });
    map.on("mouseleave", "municipios-points", () => {
      map.getCanvas().style.cursor = "";
    });
  }

  return <div ref={containerRef} className="w-full h-[520px] rounded-xl" style={{ background: C.canvas }} />;
}