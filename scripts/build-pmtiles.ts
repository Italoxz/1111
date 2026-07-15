import { execSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const INPUT_DIR = resolve("src/data");
const OUTPUT_DIR = resolve("public/tiles");
const OUTPUT_FILE = resolve(OUTPUT_DIR, "amazonia.pmtiles");
const GEOJSON_SOURCE = resolve(INPUT_DIR, "amazonia-legal-estados.geojson");

const UF_CODES: Record<string, { uf: string; nome: string; codigo: string }> = {
  "11": { uf: "RO", nome: "Rondônia", codigo: "11" },
  "12": { uf: "AC", nome: "Acre", codigo: "12" },
  "13": { uf: "AM", nome: "Amazonas", codigo: "13" },
  "14": { uf: "RR", nome: "Roraima", codigo: "14" },
  "15": { uf: "PA", nome: "Pará", codigo: "15" },
  "16": { uf: "AP", nome: "Amapá", codigo: "16" },
  "17": { uf: "TO", nome: "Tocantins", codigo: "17" },
  "21": { uf: "MA", nome: "Maranhão", codigo: "21" },
  "51": { uf: "MT", nome: "Mato Grosso", codigo: "51" },
};

function run(cmd: string) {
  console.log(`$ ${cmd}`);
  execSync(cmd, { stdio: "inherit", cwd: process.cwd() });
}

function main() {
  console.log("🔧 Building PMTiles for Amazônia Legal...\n");

  if (!existsSync(OUTPUT_DIR)) {
    mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  // Step 1: Generate merged GeoJSON with state boundaries from municipal data
  console.log("📦 Merging state boundaries from municipal GeoJSONs...");
  const stateFeatures = [];

  for (const [codigo, info] of Object.entries(UF_CODES)) {
    const munFile = resolve(INPUT_DIR, `geojs-${codigo}-mun.json`);
    if (!existsSync(munFile)) {
      console.warn(`⚠️  Missing ${munFile}, skipping ${info.uf}`);
      continue;
    }

    console.log(`  Processing ${info.uf} (${info.nome})...`);
    const data = JSON.parse(readFileSync(munFile, "utf-8"));
    
    // Dissolve municipal boundaries into state boundary
    const stateFeature = {
      type: "Feature",
      properties: {
        CD_UF: parseInt(codigo, 10),
        NM_UF: info.nome,
        SIGLA_UF: info.uf,
        CD_RGINT: 0,
        NM_RGINT: "",
        CD_RGI: 0,
        NM_RGI: "",
      },
      geometry: {
        type: "GeometryCollection",
        geometries: data.features.map((f: any) => f.geometry),
      },
    };
    stateFeatures.push(stateFeature);
  }

  const mergedGeoJSON = {
    type: "FeatureCollection",
    features: stateFeatures,
  };

  writeFileSync(GEOJSON_SOURCE, JSON.stringify(mergedGeoJSON));
  console.log(`✅ Written ${stateFeatures.length} state features to ${GEOJSON_SOURCE}\n`);

  // Step 2: Generate PMTiles using tippecanoe (optional - skip if not available)
  console.log("🗺️  Generating PMTiles with tippecanoe...");
  
  let tippecanoeAvailable = false;
  try {
    execSync("tippecanoe --version", { stdio: "ignore" });
    tippecanoeAvailable = true;
  } catch {
    console.warn("⚠️  tippecanoe not found. Skipping PMTiles generation.");
    console.warn("   Install tippecanoe for vector tiles: brew install tippecanoe (macOS) or apt-get install tippecanoe (Ubuntu)");
    console.warn("   On Windows, use WSL or run in GitHub Actions (Linux).");
    console.warn("   The app will fall back to GeoJSON source.\n");
  }

  if (tippecanoeAvailable) {
    // Generate MBTiles first
    const mbtilesPath = "/tmp/amazonia.mbtiles";
    run(`tippecanoe -o ${mbtilesPath} --layer=estados --minimum-zoom=0 --maximum-zoom=8 --drop-densest-as-needed --force ${GEOJSON_SOURCE}`);

    // Convert to PMTiles
    console.log("\n📦 Converting MBTiles to PMTiles...");
    run(`pmtiles convert ${mbtilesPath} ${OUTPUT_FILE}`);

    // Verify
    const stats = execSync(`pmtiles info ${OUTPUT_FILE}`, { encoding: "utf-8" });
    console.log(`\n${stats}`);
    console.log(`✅ PMTiles generated: ${OUTPUT_FILE}`);
  } else {
    console.log("✅ GeoJSON source ready at:", GEOJSON_SOURCE);
  }
}

main();