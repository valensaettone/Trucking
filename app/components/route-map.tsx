import { geoMercator, geoPath, type GeoPermissibleObjects } from "d3-geo";
import { feature, mesh } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import countries110 from "world-atlas/countries-110m.json";
import countries50 from "world-atlas/countries-50m.json";
import land110 from "world-atlas/land-110m.json";
import land50 from "world-atlas/land-50m.json";
import type { CSSProperties } from "react";

import type { HeroMap, MapPlace } from "@/lib/client";

import styles from "./route-map.module.css";

/**
 * Hero backdrop for clients without footage of their own: a real map of the
 * lanes the company says it runs, drawn as the visitor scrolls.
 *
 * Everything is projected here, on the server, at build time: the browser
 * gets plain SVG paths, and the only motion is CSS reading `--p` (scroll
 * progress, 0 to 1) that `scroll-stage.tsx` writes on the stage.
 *
 * Two framings of the same map are rendered: a wide one with the lanes on
 * the right (the copy sits on the left on desktop), and a tall one with the
 * lanes up top (the copy sits at the bottom on phones). CSS shows one.
 */

type Frame = {
  w: number;
  h: number;
  /** Box the places are fitted into. */
  box: [[number, number], [number, number]];
  label: number;
};

/*
 * The SVG is drawn with "slice", so part of the frame is cropped depending
 * on the window. The boxes stay inside what every window shows:
 *  - wide: right of the copy column (which reaches x ~950 on a 16:9
 *    screen), below the fixed header even on a short laptop window at 9:4
 *    (which crops top and bottom to y 144–856), with room for side labels;
 *  - tall, from phones at 9:19.5 (sides cropped to x 77–723) to tablets.
 */
const WIDE: Frame = { w: 1600, h: 1000, box: [[900, 290], [1370, 740]], label: 21 };
const TALL: Frame = { w: 800, h: 1400, box: [[220, 210], [580, 600]], label: 27 };

/** Lanes span at least this many degrees, so a short hop still shows context. */
const MIN_SPAN = 9;

/** Lanes start drawing after the intro and finish before the closing panel. */
const DRAW_FROM = 0.06;
const DRAW_TO = 0.74;

type Countries = Topology<{ countries: GeometryCollection }>;
type Land = Topology<{ land: GeometryCollection }>;

function render(map: HeroMap, frame: Frame) {
  const places = Object.values(map.places);
  const lons = places.map((p) => p.lon);
  const lats = places.map((p) => p.lat);
  const span = Math.max(...lons) - Math.min(...lons);
  const world = span > 100;

  // Pad the fitted extent out to MIN_SPAN around the centre.
  const cx = (Math.max(...lons) + Math.min(...lons)) / 2;
  const cy = (Math.max(...lats) + Math.min(...lats)) / 2;
  const pad = (map.minSpan ?? MIN_SPAN) / 2;
  const fitTo: GeoPermissibleObjects = {
    type: "MultiPoint",
    coordinates: [
      ...places.map((p) => [p.lon, p.lat]),
      [cx - pad, cy - pad * 0.7],
      [cx + pad, cy + pad * 0.7],
    ],
  };

  const projection = geoMercator()
    .fitExtent(frame.box, fitTo)
    .clipExtent([
      [-20, -20],
      [frame.w + 20, frame.h + 20],
    ]);
  // Whole-pixel precision is plenty at world scale and halves the markup.
  const path = geoPath(projection).digits(world ? 0 : 1);

  // Land as one shape (each coastline once); countries only for borders.
  const landTopo = (world ? land110 : land50) as unknown as Land;
  const land = path(feature(landTopo, landTopo.objects.land)) ?? "";
  const topo = (world ? countries110 : countries50) as unknown as Countries;
  // At world scale, borders are noise (and weight); regional maps keep them
  // because crossing one is usually the point.
  const borders = world
    ? ""
    : (path(mesh(topo, topo.objects.countries, (a, b) => a !== b)) ?? "");

  const at = (p: MapPlace) => projection([p.lon, p.lat]) ?? [0, 0];

  const step = (DRAW_TO - DRAW_FROM) / map.routes.length;
  const routes = map.routes.map(([from, to], i) => {
    const [x1, y1] = at(map.places[from]);
    const [x2, y2] = at(map.places[to]);
    // A gentle arc, bulging away from the map's lower edge.
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    let nx = -dy / len;
    let ny = dx / len;
    if (ny > 0) {
      nx = -nx;
      ny = -ny;
    }
    const bulge = len * 0.22;
    const d = `M${x1.toFixed(1)} ${y1.toFixed(1)}Q${(mx + nx * bulge).toFixed(1)} ${(my + ny * bulge).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    const start = DRAW_FROM + i * step;
    return { key: `${from}-${to}-${i}`, d, start, dur: Math.max(step * 1.6, 0.12), to };
  });

  // A destination appears when the first lane reaching it lands.
  const reveal = new Map<string, number>();
  for (const r of routes) {
    if (!reveal.has(r.to)) reveal.set(r.to, r.start + r.dur * 0.9);
  }

  const pins = Object.entries(map.places).map(([key, place]) => {
    const [x, y] = at(place);
    return { key, place, x, y, show: place.base ? 0 : (reveal.get(key) ?? 0) };
  });

  return { land, borders, routes, pins };
}

const LABEL_OFFSET = 18;

function labelProps(side: MapPlace["side"], x: number, y: number, size: number) {
  switch (side) {
    case "left":
      return { x: x - LABEL_OFFSET, y: y + size * 0.35, textAnchor: "end" as const };
    case "top":
      return { x, y: y - LABEL_OFFSET, textAnchor: "middle" as const };
    case "bottom":
      return { x, y: y + LABEL_OFFSET + size * 0.8, textAnchor: "middle" as const };
    default:
      return { x: x + LABEL_OFFSET, y: y + size * 0.35, textAnchor: "start" as const };
  }
}

function MapSvg({ map, frame, className }: { map: HeroMap; frame: Frame; className: string }) {
  const { land, borders, routes, pins } = render(map, frame);
  const base = pins.find((p) => p.place.base);

  return (
    <svg
      className={`${styles.map} ${className}`}
      viewBox={`0 0 ${frame.w} ${frame.h}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      style={
        {
          // Push in on the middle of the lanes, so nothing drifts off-frame.
          "--ox": `${(frame.box[0][0] + frame.box[1][0]) / 2}px`,
          "--oy": `${(frame.box[0][1] + frame.box[1][1]) / 2}px`,
        } as CSSProperties
      }
    >
      <defs>
        <radialGradient id={`${className}-glow`}>
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0.35" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g className={styles.camera}>
        <path className={styles.land} d={land} />
        <path className={styles.borders} d={borders} />

        {base ? (
          <circle cx={base.x} cy={base.y} r={frame.w * 0.22} fill={`url(#${className}-glow)`} />
        ) : null}

        {routes.map((r) => (
          <g
            key={r.key}
            className={styles.route}
            style={{ "--s": r.start, "--d": r.dur } as CSSProperties}
          >
            <path className={styles.trail} d={r.d} />
            <path className={styles.arc} d={r.d} pathLength={1} />
            <circle className={styles.runner} r={5}>
              <animateMotion dur="3.2s" repeatCount="indefinite" path={r.d} />
            </circle>
          </g>
        ))}

        {pins.map((p) => (
          <g
            key={p.key}
            className={p.place.base ? styles.base : styles.pin}
            style={{ "--s": p.show } as CSSProperties}
          >
            {p.place.base ? <circle className={styles.pulse} cx={p.x} cy={p.y} r={10} /> : null}
            <circle className={styles.dot} cx={p.x} cy={p.y} r={p.place.base ? 9 : 6} />
            <text
              className={styles.label}
              fontSize={frame.label}
              {...labelProps(p.place.side, p.x, p.y, frame.label)}
            >
              {p.place.label}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

export default function RouteMap({ map }: { map: HeroMap }) {
  return (
    <div className={styles.wrap}>
      <MapSvg map={map} frame={WIDE} className={styles.wide} />
      <MapSvg map={map} frame={TALL} className={styles.tall} />
    </div>
  );
}
