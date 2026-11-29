import { geoMercator, geoPath, type GeoPermissibleObjects } from "d3-geo";
import { feature, mesh } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import countries110 from "world-atlas/countries-110m.json";
import countries50 from "world-atlas/countries-50m.json";
import land110 from "world-atlas/land-110m.json";
import land50 from "world-atlas/land-50m.json";

import type { HeroMap, MapPlace } from "@/lib/client";

import s from "./lane-map.module.css";

/**
 * A client's lanes on a real map, for the variant pages. Projected on the
 * server at build time: the browser gets plain SVG. Colours come from CSS
 * variables on any ancestor (`--map-land`, `--map-border`, `--map-lane`,
 * `--map-pin`, `--map-label`), so one map fits a light or a dark page. The
 * lanes draw in once when the page loads.
 */

type Countries = Topology<{ countries: GeometryCollection }>;
type Land = Topology<{ land: GeometryCollection }>;

type Props = {
  map: HeroMap;
  /** Width / height of the drawing. */
  width?: number;
  height?: number;
  className?: string;
  /** Accessible description; the map is decorative without it. */
  label?: string;
};

const OFFSET = 14;

export default function LaneMap({ map, width = 800, height = 600, className, label }: Props) {
  const places = Object.values(map.places);
  const lons = places.map((p) => p.lon);
  const lats = places.map((p) => p.lat);
  const world = Math.max(...lons) - Math.min(...lons) > 100;

  const cx = (Math.max(...lons) + Math.min(...lons)) / 2;
  const cy = (Math.max(...lats) + Math.min(...lats)) / 2;
  const pad = (map.minSpan ?? 9) / 2;
  const fitTo: GeoPermissibleObjects = {
    type: "MultiPoint",
    coordinates: [
      ...places.map((p) => [p.lon, p.lat]),
      [cx - pad, cy - pad * 0.7],
      [cx + pad, cy + pad * 0.7],
    ],
  };

  // Margins leave room for the labels on every side.
  const mx = width * 0.16;
  const my = height * 0.14;
  const projection = geoMercator()
    .fitExtent(
      [
        [mx, my],
        [width - mx, height - my],
      ],
      fitTo,
    )
    .clipExtent([
      [-10, -10],
      [width + 10, height + 10],
    ]);
  const path = geoPath(projection).digits(world ? 0 : 1);

  const landTopo = (world ? land110 : land50) as unknown as Land;
  const land = path(feature(landTopo, landTopo.objects.land)) ?? "";
  const topo = (world ? countries110 : countries50) as unknown as Countries;
  const borders = world
    ? ""
    : (path(mesh(topo, topo.objects.countries, (a, b) => a !== b)) ?? "");

  const at = (p: MapPlace) => projection([p.lon, p.lat]) ?? [0, 0];

  const lanes = map.routes.map(([from, to], i) => {
    const [x1, y1] = at(map.places[from]);
    const [x2, y2] = at(map.places[to]);
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    let nx = -dy / len;
    let ny = dx / len;
    if (ny > 0) {
      nx = -nx;
      ny = -ny;
    }
    const b = len * 0.2;
    const qx = (x1 + x2) / 2 + nx * b;
    const qy = (y1 + y2) / 2 + ny * b;
    return { key: `${from}-${to}-${i}`, d: `M${x1.toFixed(1)} ${y1.toFixed(1)}Q${qx.toFixed(1)} ${qy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`, i };
  });

  const size = Math.round(width / 40);

  return (
    <svg
      className={`${s.map} ${className ?? ""}`}
      viewBox={`0 0 ${width} ${height}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <path className={s.land} d={land} />
      {borders && <path className={s.borders} d={borders} />}
      {lanes.map((l) => (
        <path
          key={l.key}
          className={s.lane}
          d={l.d}
          pathLength={1}
          style={{ animationDelay: `${0.3 + l.i * 0.18}s` }}
        />
      ))}
      {Object.entries(map.places).map(([key, p]) => {
        const [x, y] = at(p);
        const side = p.side ?? "right";
        const t =
          side === "left"
            ? { x: x - OFFSET, y: y + size * 0.35, anchor: "end" as const }
            : side === "top"
              ? { x, y: y - OFFSET, anchor: "middle" as const }
              : side === "bottom"
                ? { x, y: y + OFFSET + size * 0.8, anchor: "middle" as const }
                : { x: x + OFFSET, y: y + size * 0.35, anchor: "start" as const };
        return (
          <g key={key} className={p.base ? s.base : s.pin}>
            {p.base && <circle className={s.halo} cx={x} cy={y} r={size * 0.9} />}
            <circle className={s.dot} cx={x} cy={y} r={p.base ? size * 0.38 : size * 0.26} />
            <text className={s.label} x={t.x} y={t.y} textAnchor={t.anchor} fontSize={size}>
              {p.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
