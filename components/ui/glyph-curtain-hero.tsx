"use client"

import * as React from "react"

/**
 * Glyph Curtain Hero — Colombian Loom, Waxed Thread & Czech Chaquira Edition.
 *
 * Each artisanal jewelry cutout defines its exact silhouette contour and top
 * suspension attachment points so warp threads hang cleanly from the wooden
 * loom bar, tuck seamlessly behind each piece's unique shape (curved collar bib,
 * arched cuff bracelet, twin split fringe earrings, circular bead wreath), and
 * cascade into kinetic Czech glass-bead diamond tapestries with fringe tassels.
 */

export type CurtainSilhouette =
  | "collar-arc"
  | "cuff-arc"
  | "twin-earrings"
  | "circle-wreath"

export interface HangPoint {
  /** Horizontal position as a fraction of the rendered piece width (0..1). */
  x: number
  /** Vertical position as a fraction of the rendered piece height (0..1). */
  y: number
}

export interface GlyphCurtainDestination {
  id?: string
  name: string
  /** Region / origin note for archival framing. */
  region?: string
  /** Price label in COP for immediate shoppable clarity. */
  priceLabel?: string
  /** A Colombian weaving word shown above the headline. */
  word: string
  /** Its pronunciation and cultural meaning. */
  gloss: string
  /** Editorial display phrase following the name and rule. */
  headline: string
  /** Short archival note at the right margin. */
  caption: string
  /** Thread count / craft note shown subtly. */
  craftSpec?: string
  /** Text threaded along the hanging warp strands. Spaces leave airy gaps. */
  glyphs: string
  /** Canvas font family for the hanging strands. */
  glyphFont: string
  /** Accent glass-bead pigment colors woven into the swaying warp threads. */
  beadColors?: string[]
  /** Soft warm paper-glow accent tint behind the stage. */
  glowTint?: string
  /** Geometric silhouette profile so threads hug each piece with zero floating gaps. */
  silhouette: CurtainSilhouette
  /** Top suspension cord anchors connecting the wooden loom bar to the piece. */
  hangPoints: HangPoint[]
  roof: {
    src: string
    /** Intrinsic pixel size (or aspect reference) of the cutout image. */
    width: number
    height: number
    /** Piece width as a share of the stage width (clamped by maxHeightRatio). */
    scale: number
    /** Max rendered height as a share of stage height. */
    maxHeightRatio?: number
    /** Curtain width strictly as a share of the rendered piece width (<= 1 keeps threads inside silhouette). */
    span: number
  }
}

export interface GlyphCurtainHeroProps {
  destinations?: GlyphCurtainDestination[]
  initialIndex?: number
  brand?: string
  links?: { label: string; href: string }[]
  cta?: string
  onCta?: () => void
  /** Opens customization / quick-view for the active edition. */
  onExplore?: (destination: GlyphCurtainDestination, index: number) => void
  /** Scrolls smoothly to the catalog grid. */
  onViewCatalog?: () => void
  onChange?: (index: number) => void
  /** Hide the internal top bar when rendered inside a page with a dedicated site header. */
  hideNav?: boolean
  /** Minimum height of the hero section. */
  height?: string
  /** Optional external stylesheet URL; null uses the app's configured fonts. */
  fontHref?: string | null
  className?: string
}

const MONO = "var(--font-mono), 'IBM Plex Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace"
const DISPLAY = "var(--font-display), 'Fraunces', Georgia, serif"
const SANS = "var(--font-sans), 'Plus Jakarta Sans', system-ui, sans-serif"

export const COLOMBIAN_LOOM_EDITIONS: GlyphCurtainDestination[] = [
  {
    id: "opuamesa-1",
    name: "San Antonio",
    region: "Santiago de Cali · 3°26′N 76°32′W",
    priceLabel: "$ 75.000 COP",
    word: "Urdimbre",
    gloss: "(ur·dim·bre) Los hilos tensos que sostienen la memoria en el telar",
    headline: "pechera ceremonial, chaquira checa y brisa caleña",
    caption:
      "Más de 3.500 cuentas calibradas tejidas fila a fila en telar de madera desde la Colina de San Antonio, Cali.",
    craftSpec: "24 h de telar · Preciosa #10",
    glyphs:
      "urdimbre · trama · chaquira checa · telar de madera · colina de San Antonio · Santiago de Cali · hilos tensos a la cera · sol de montaña · rombo protector · Colombia tejida a mano · ",
    glyphFont: MONO,
    beadColors: ["#9E3524", "#D09020", "#1F7A8C", "#1F1B16"],
    glowTint: "rgba(208, 144, 32, 0.14)",
    silhouette: "collar-arc",
    hangPoints: [{ x: 0.5, y: 0.06 }],
    roof: {
      src: "/media/vendors/opuamesa/hero-collar-cutout.webp",
      width: 780,
      height: 980,
      scale: 0.72,
      maxHeightRatio: 0.44,
      span: 0.86,
    },
  },
  {
    id: "opuamesa-3",
    name: "Cordillera",
    region: "Cordillera Occidental · Valle del Cauca",
    priceLabel: "$ 25.000 COP",
    word: "Chumbe",
    gloss: "(chum·be) Faja tejida que resguarda el camino y la palabra",
    headline: "rombos andinos, nudo firme y protección cotidiana",
    caption:
      "Pulsera tejida en bastidor tradicional con cierre corredizo en macramé y borlas de hilo negro encerado.",
    craftSpec: "6 h de urdimbre · Borlas algodón",
    glyphs:
      "chumbe andino · caminos de cordillera · nudo de macramé · borla negra · hilos de protección · Valle del Cauca · geometría viva · bastidor de madera · mano artesana colombiana · ",
    glyphFont: MONO,
    beadColors: ["#1F7A8C", "#9E3524", "#D49B27", "#1F1B16"],
    glowTint: "rgba(31, 122, 140, 0.13)",
    silhouette: "cuff-arc",
    hangPoints: [
      { x: 0.28, y: 0.21 },
      { x: 0.74, y: 0.19 },
    ],
    roof: {
      src: "/media/vendors/opuamesa/hero-pulsera-cutout.webp",
      width: 960,
      height: 890,
      scale: 0.74,
      maxHeightRatio: 0.41,
      span: 0.85,
    },
  },
  {
    id: "opuamesa-2",
    name: "Pacífico",
    region: "Litoral Pacífico · Herencia de Fleco",
    priceLabel: "$ 35.000 COP",
    word: "Trama",
    gloss: "(tra·ma) El hilo que cruza y da cadencia a cada fleco",
    headline: "cascada de flecos, ligereza y pulso del litoral",
    caption:
      "Aretes ultraligeros de 5 gramos con caída libre en tonos barro cocido, maíz dorado y piedra azabache.",
    craftSpec: "8 h a mano · 5 g ultraligeros",
    glyphs:
      "flecos en caída libre · brisa del Pacífico colombiano · barro cocido, maíz y piedra negra · hilo encerado de alta tensión · aguja delgada · cadencia que acompaña el paso · Opua Mesa · ",
    glyphFont: MONO,
    beadColors: ["#A64228", "#C88E2B", "#6B5E52", "#26211D"],
    glowTint: "rgba(166, 66, 40, 0.13)",
    silhouette: "twin-earrings",
    hangPoints: [
      { x: 0.24, y: 0.05 },
      { x: 0.76, y: 0.05 },
    ],
    roof: {
      src: "/media/vendors/opuamesa/hero-aretes-cutout.webp",
      width: 520,
      height: 980,
      scale: 0.56,
      maxHeightRatio: 0.47,
      span: 0.86,
    },
  },
  {
    id: "opuamesa-4",
    name: "El Valle",
    region: "Valle del Cauca · Taller Opua Mesa",
    priceLabel: "$ 42.000 COP",
    word: "Mostacilla",
    gloss: "(mos·ta·ci·lla) Semilla de vidrio calibrada a pulso paciente",
    headline: "cuatro pigmentos sagrados, aguja fina y oficio lento",
    caption:
      "Selección milimétrica de vidrio checo Preciosa Ornela en paleta de fuego, agua limpia, maíz y tierra fértil.",
    craftSpec: "10 h en peyote · Paleta a pedido",
    glyphs:
      "mostacilla calibrada · fuego, agua de río, maíz dorado y tierra nutricia · selección cuenta por cuenta sobre mesa de madera · oficio pausado en el Valle del Cauca · Colombia tejida a mano · ",
    glyphFont: MONO,
    beadColors: ["#238494", "#9E3524", "#C88A1E", "#1F1B16"],
    glowTint: "rgba(35, 132, 148, 0.12)",
    silhouette: "circle-wreath",
    hangPoints: [
      { x: 0.36, y: 0.12 },
      { x: 0.64, y: 0.12 },
    ],
    roof: {
      src: "/media/vendors/opuamesa/hero-cuentas-cutout.webp",
      width: 900,
      height: 900,
      scale: 0.68,
      maxHeightRatio: 0.42,
      span: 0.76,
    },
  },
]

export const DEFAULT_DESTINATIONS = COLOMBIAN_LOOM_EDITIONS

// #region physics
export interface Strand {
  /** Anchor at rest, before the piece's slide offset. */
  ax: number
  ay: number
  /** Local column index within its curtain group (supports split twin cascades). */
  col: number
  /** Total columns in its curtain group for symmetrical diamond patterns. */
  cols: number
  /** Drawn positions. */
  x: Float32Array
  y: Float32Array
  /** Sideways offset from the hanging line, and its velocity. */
  u: Float32Array
  v: Float32Array
  /** Previous step, relative to the roof offset then: blends smoothly on 120/144 Hz screens. */
  ox: Float32Array
  oy: Float32Array
  seg: number
  phase: number
  chars: string[]
}

export interface Pointer {
  x: number
  y: number
  /** Radius of the round "hand" pressed into the thread curtain. */
  r: number
  on: boolean
}

interface AnchorSpec {
  ax: number
  ay: number
  col: number
  cols: number
  rows: number
  phase: number
}

/**
 * Computes exact anchor coordinates for each column so every thread emerges cleanly
 * from behind the jewelry silhouette with zero floating edges or mid-air gaps.
 */
function buildSilhouetteAnchors(
  silhouette: CurtainSilhouette,
  roofLeft: number,
  roofTop: number,
  rw: number,
  rh: number,
  spanRatio: number,
  seg: number,
  bottomY: number,
  fs: number
): AnchorSpec[] {
  const out: AnchorSpec[] = []
  const tuckPx = Math.max(4, Math.min(8, rh * 0.032))

  if (silhouette === "twin-earrings") {
    // Two distinct V-pointed cascades directly beneath the left and right earrings,
    // leaving the empty center gap completely clear of floating threads.
    const clusters = [
      { xStart: 0.085, xEnd: 0.405, peakX: 0.245 },
      { xStart: 0.595, xEnd: 0.915, peakX: 0.755 },
    ]
    const clusterW = rw * (clusters[0].xEnd - clusters[0].xStart)
    const rawCols = Math.max(5, Math.min(11, Math.round(clusterW / (fs * 1.18))))
    const oddCols = rawCols % 2 === 0 ? rawCols + 1 : rawCols

    clusters.forEach((cluster, gIdx) => {
      for (let c = 0; c < oddCols; c++) {
        const u = oddCols === 1 ? 0.5 : c / (oddCols - 1) // 0..1 inside earring
        const xFrac = cluster.xStart + u * (cluster.xEnd - cluster.xStart)
        const distFromTip = Math.abs(u - 0.5) * 2 // 0 at V-tip, 1 at outer fringe edge
        // Matches the actual pointed V-fringe bottom of hero-aretes-cutout.webp
        const yFrac = 0.935 - distFromTip * 0.175
        const ax = roofLeft + xFrac * rw
        const ay = roofTop + yFrac * rh - tuckPx
        const availableRows = Math.floor((bottomY - ay) / seg)
        // Mirror the earring's pointed V chevron at the bottom fringe
        const chevronTrim = Math.round(distFromTip * 2.6)
        const rows = Math.max(6, availableRows - chevronTrim)
        out.push({
          ax,
          ay,
          col: c,
          cols: oddCols,
          rows,
          phase: (gIdx * oddCols + c) * 1.12,
        })
      }
    })
    return out
  }

  // Single unified silhouette (collar-arc, cuff-arc, circle-wreath)
  const curtainW = rw * spanRatio
  const curtainLeft = roofLeft + (rw - curtainW) / 2
  const rawCols = Math.max(11, Math.min(29, Math.round(curtainW / (fs * 1.32))))
  const oddCols = rawCols % 2 === 0 ? rawCols + 1 : rawCols

  for (let c = 0; c < oddCols; c++) {
    const tNorm = oddCols === 1 ? 0 : (c / (oddCols - 1)) * 2 - 1 // -1 .. 1
    const ax = oddCols === 1 ? curtainLeft + curtainW / 2 : curtainLeft + (curtainW * c) / (oddCols - 1)

    let yFrac = 0.92
    let trimScale = 2.2

    if (silhouette === "collar-arc") {
      // Wide semi-circular beaded bib: y = 0.77 at outer corners down to 0.955 at center
      yFrac = 0.77 + 0.185 * (1 - tNorm * tNorm)
      trimScale = 2.4
    } else if (silhouette === "cuff-arc") {
      // Arched woven bracelet cuff: y = 0.79 at curved walls down to 0.945 at center
      yFrac = 0.79 + 0.155 * (1 - tNorm * tNorm)
      trimScale = 1.8
    } else if (silhouette === "circle-wreath") {
      // Circular wreath of loose beads: true circular lower arc centered at (0.5, 0.5)
      const dx = tNorm * (spanRatio * 0.48)
      const rCircle = 0.435
      yFrac = 0.5 + Math.sqrt(Math.max(0.02, rCircle * rCircle - dx * dx))
      trimScale = 2.6
    }

    const ay = roofTop + yFrac * rh - tuckPx
    const availableRows = Math.floor((bottomY - ay) / seg)
    const edgeTrim = Math.round(Math.abs(tNorm) * trimScale)
    const rows = Math.max(6, availableRows - edgeTrim)

    out.push({
      ax,
      ay,
      col: c,
      cols: oddCols,
      rows,
      phase: c * 1.14,
    })
  }

  return out
}

export function makeStrandsFromAnchors(
  anchors: AnchorSpec[],
  seg: number,
  text: string
): Strand[] {
  const glyphs = Array.from(text)
  const totalCols = Math.max(1, anchors.length)
  return anchors.map((spec, idx) => {
    const x = new Float32Array(spec.rows)
    const y = new Float32Array(spec.rows)
    for (let r = 0; r < spec.rows; r++) {
      x[r] = spec.ax
      y[r] = spec.ay + r * seg
    }
    const chars: string[] = []
    for (let r = 0; r < spec.rows; r++) {
      chars.push(glyphs[(r * totalCols + idx) % glyphs.length] || "")
    }
    return {
      ax: spec.ax,
      ay: spec.ay,
      col: spec.col,
      cols: spec.cols,
      x,
      y,
      u: new Float32Array(spec.rows),
      v: new Float32Array(spec.rows),
      ox: x.slice(),
      oy: y.slice(),
      seg,
      phase: spec.phase,
      chars,
    }
  })
}

/** Re-derive drawn positions: each link keeps its length, so a bent thread rises. */
export function layoutStrand(s: Strand, dx: number) {
  const n = s.x.length
  s.x[0] = s.ax + dx
  s.y[0] = s.ay
  for (let i = 1; i < n; i++) {
    s.x[i] = s.ax + dx + s.u[i]
    const h = s.x[i] - s.x[i - 1]
    const hh = Math.min(h * h, s.seg * s.seg * 0.98)
    s.y[i] = s.y[i - 1] + Math.sqrt(s.seg * s.seg - hh)
  }
}

export function stepStrands(
  strands: Strand[],
  dx: number,
  t: number,
  wind: number,
  p: Pointer,
  integrate = true
) {
  const r = p.r
  const r2 = r * r
  for (const s of strands) {
    const n = s.x.length
    const u = s.u
    const v = s.v
    const move = s.ax + dx - s.x[0]
    if (move !== 0) {
      for (let i = 1; i < n; i++) u[i] -= move * 0.085 * (i / n)
    }
    if (integrate) {
      for (let i = 1; i < n; i++) {
        const below = i === n - 1 ? u[i] : u[i + 1]
        const tension = 0.16 + 0.31 * (1 - i / n)
        const breeze =
          wind * 0.00045 * Math.sin(t * 0.85 + s.phase + i * 0.09) * (i / n)
        const acc = tension * (u[i - 1] + below - 2 * u[i]) - 0.0024 * u[i] + breeze
        v[i] = (v[i] + acc) * 0.905
      }
      for (let i = 1; i < n; i++) u[i] += v[i]
      for (let i = 1; i < n - 1; i++) u[i] += (u[i - 1] + u[i + 1] - 2 * u[i]) * 0.22
    }
    layoutStrand(s, dx)
    if (p.on && r > 0.5) {
      let hit = false
      for (let i = 1; i < n; i++) {
        const ey = s.y[i] - p.y
        if (ey * ey >= r2) continue
        const half = Math.sqrt(r2 - ey * ey)
        const ex = s.x[i] - p.x
        if (Math.abs(ex) >= half) continue
        const nx = p.x + (ex >= 0 ? half : -half)
        u[i] += nx - s.x[i]
        v[i] *= 0.48
        hit = true
      }
      if (hit) layoutStrand(s, dx)
    }
  }
}

export const easeIn = (t: number) => t * t * t
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
// #endregion physics

function wovenBeadColorIndex(col: number, cols: number, row: number): number {
  const mid = (cols - 1) / 2
  const dc = Math.abs(col - mid)

  // Row 0 is tucked behind the piece; Row 1 starts a clean alternating beaded collar seam
  if (row === 0) return -1
  if (row === 1) return col % 2 === 0 ? 0 : 1

  // Smaller diamond rhythm for narrow twin earring cascades (cols <= 11)
  if (cols <= 11) {
    if (row >= 2 && row <= 6) {
      const dr = Math.abs(row - 4)
      const manhattan = Math.round(dc) + dr
      if (manhattan === 0) return 0
      if (manhattan === 1) return 1
      if (manhattan === 2) return 2
      if (manhattan === 3 && (row === 4 || Math.round(dc) === 2)) return 3
    }
    if (row > 7 && (col + row) % 7 === 0) return (col + row) % 3
    return -1
  }

  // Full symmetrical Andean diamond medallion for wide curtains
  if (row >= 2 && row <= 8) {
    const dr = Math.abs(row - 5)
    const manhattan = Math.round(dc) + dr
    if (manhattan === 0 || manhattan === 1) return 0
    if (manhattan === 2) return 1
    if (manhattan === 3) return 2
    if (manhattan === 4 && (row === 5 || Math.round(dc) === 4)) return 3
    const sideCycle = Math.abs(((col + 3) % 6) - 3) + dr
    if (sideCycle === 2) return 1
    if (sideCycle === 3 && row % 2 === 1) return 2
  }

  if (row > 9 && (col + row) % 11 === 0) return (col + row) % 3
  return -1
}

const PAPER =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='a'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.95 .045' numOctaves='2' seed='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .32 0 0 0 0 .27 0 0 0 0 .2 0 0 0 .48 -.18'/%3E%3C/filter%3E%3Cfilter id='b'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.045 .95' numOctaves='2' seed='8' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .32 0 0 0 0 .27 0 0 0 0 .2 0 0 0 .44 -.17'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23a)'/%3E%3Crect width='100%25' height='100%25' filter='url(%23b)'/%3E%3C/svg%3E\")"

const css =
  ".gch-root{--gch-paper:#eae3d4;--gch-ink:#1f1b16;--gch-soft:#544c41;--gch-accent:#9e3524;--gch-ochre:#b87b1a;--gch-line:rgba(31,27,22,.16);--gch-thread:rgba(31,27,22,.24);--gch-shadow:rgba(46,34,18,.11);--gch-glow-tint:rgba(208,144,32,.14);--gch-g:clamp(16px,4vw,56px);--gch-stage:clamp(280px,min(38vw,58svh),540px);position:relative;width:100%;display:grid;grid-template-rows:auto minmax(0,1fr);overflow:hidden;box-sizing:border-box;background-color:var(--gch-paper);background-image:" +
  PAPER +
  ";color:var(--gch-ink);font-family:" +
  DISPLAY +
  ";touch-action:pan-y;isolation:isolate}" +
  ".gch-root:focus-visible{outline:2px solid var(--gch-ink);outline-offset:-3px}" +
  ":where(.dark) .gch-root{--gch-paper:#1b1814;--gch-ink:#ede6d6;--gch-soft:#b5ac9c;--gch-accent:#d45b47;--gch-ochre:#d89b3c;--gch-line:rgba(237,230,214,.18);--gch-thread:rgba(237,230,214,.25);--gch-shadow:rgba(0,0,0,.35)}" +
  ".gch-root *,.gch-root *::before,.gch-root *::after{box-sizing:border-box}" +
  ".gch-root img{max-width:none}" +
  ".gch-canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}" +
  ".gch-glow{position:absolute;inset:0;pointer-events:none;z-index:0;background:radial-gradient(ellipse 46% 52% at 50% 34%,rgba(255,250,240,.58),transparent 72%);transition:opacity .45s ease}" +
  ".gch-glow-tint{position:absolute;inset:0;pointer-events:none;z-index:0;transition:background .5s cubic-bezier(.16,1,.3,1)}" +
  ":where(.dark) .gch-glow{background:radial-gradient(ellipse 46% 52% at 50% 34%,rgba(216,155,60,.08),transparent 72%)}" +
  ".gch-meta-strip{position:relative;z-index:3;display:flex;align-items:center;justify-content:space-between;gap:12px;max-width:1440px;width:100%;margin:0 auto;padding:16px var(--gch-g) 0;font-family:" +
  MONO +
  ";font-size:11.5px;color:var(--gch-soft)}" +
  ".gch-meta-strip span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}" +
  ".gch-nav{position:relative;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:20px var(--gch-g) 0}" +
  ".gch-navl{display:flex;align-items:baseline;gap:clamp(18px,3vw,40px);min-width:0}" +
  ".gch-brand{font-family:" +
  DISPLAY +
  ";font-size:18px;font-weight:500;letter-spacing:-.02em;white-space:nowrap}" +
  ".gch-links{display:flex;gap:20px;margin:0;padding:0;list-style:none;font-family:" +
  MONO +
  ";font-size:12px;color:var(--gch-soft)}" +
  ".gch-links a{color:inherit;text-decoration:none;white-space:nowrap;transition:color .2s ease}" +
  ".gch-links a:hover{color:var(--gch-ink)}" +
  ".gch-cta{appearance:none;border:0;cursor:pointer;background:var(--gch-ink);color:var(--gch-paper);font-family:" +
  SANS +
  ";font-weight:500;font-size:12px;line-height:1;padding:11px 18px;min-height:40px;border-radius:2px;white-space:nowrap;transition:background-color .18s ease,transform .14s cubic-bezier(.16,1,.3,1)}" +
  ".gch-cta:hover{background:var(--gch-accent)}" +
  ".gch-cta:active{transform:scale(.97)}" +
  ".gch-main{position:relative;z-index:3;max-width:1440px;width:100%;margin:0 auto;display:grid;grid-template-columns:minmax(270px,1.15fr) var(--gch-stage) minmax(220px,.85fr);grid-template-rows:auto minmax(0,1fr);grid-template-areas:'prev stage next' 'text stage caption';column-gap:clamp(18px,2.8vw,48px);padding:8px var(--gch-g) clamp(26px,4.5svh,48px)}" +
  ".gch-stage{grid-area:stage;position:relative;min-height:clamp(430px,74svh,760px);border-left:1px solid var(--gch-line);border-right:1px solid var(--gch-line)}" +
  ".gch-loom-bar{position:absolute;left:14%;right:14%;top:clamp(10px,2svh,20px);height:6px;border-radius:3px;background:linear-gradient(180deg,#8c6641 0%,#5d4126 65%,#3e2a17 100%);box-shadow:0 6px 14px rgba(31,27,22,.18);z-index:4;pointer-events:none}" +
  ".gch-loom-bar::before,.gch-loom-bar::after{content:'';position:absolute;top:-3px;width:10px;height:12px;border-radius:2px;background:linear-gradient(180deg,#b38557 0%,#6f4e2e 100%);border:1px solid rgba(31,27,22,.28)}" +
  ".gch-loom-bar::before{left:-4px}" +
  ".gch-loom-bar::after{right:-4px}" +
  ".gch-roof{position:absolute;left:50%;top:clamp(26px,4.4svh,44px);z-index:3;will-change:transform;transform-origin:50% 6%;cursor:pointer}" +
  ".gch-roof:focus-visible{outline:2px solid var(--gch-ink);outline-offset:6px;border-radius:4px}" +
  ".gch-roof img{display:block;width:100%;height:auto;filter:drop-shadow(0 20px 22px rgba(42,29,15,.22));transition:transform .2s cubic-bezier(.16,1,.3,1),filter .2s ease}" +
  ".gch-roof:hover img{filter:drop-shadow(0 24px 26px rgba(42,29,15,.28))}" +
  ".gch-roof:active img{transform:scale(.982)}" +
  ":where(.dark) .gch-roof img{filter:drop-shadow(0 24px 28px rgba(0,0,0,.55))}" +
  ".gch-card{grid-area:prev;justify-self:start;align-self:start;margin-top:clamp(24px,6svh,64px);display:grid;justify-items:center;align-content:center;gap:6px;width:106px;min-height:98px;padding:10px 8px;border:1px solid var(--gch-line);background:rgba(251,248,241,.68);backdrop-filter:blur(6px);color:var(--gch-soft);cursor:pointer;font-family:" +
  DISPLAY +
  ";font-size:13px;line-height:1.15;transition:opacity .32s ease,color .18s ease,border-color .18s ease,background-color .18s ease,transform .18s cubic-bezier(.16,1,.3,1)}" +
  ":where(.dark) .gch-card{background:rgba(34,30,25,.65)}" +
  ".gch-card:hover{color:var(--gch-ink);border-color:var(--gch-ink);background:rgba(251,248,241,.94);transform:translateY(-2px)}" +
  ".gch-card:active{transform:translateY(0) scale(.97)}" +
  ":where(.dark) .gch-card:hover{background:rgba(44,39,33,.95)}" +
  ".gch-card.gch-next{grid-area:next;justify-self:end}" +
  ".gch-card img{width:46px;height:40px;object-fit:contain;transition:transform .2s cubic-bezier(.16,1,.3,1)}" +
  ".gch-card:hover img{transform:scale(1.09) translateY(-1px)}" +
  ".gch-card-dir{font-family:" +
  MONO +
  ";font-size:11px;letter-spacing:.03em;color:var(--gch-soft);transition:transform .18s cubic-bezier(.16,1,.3,1),color .18s ease}" +
  ".gch-card:hover .gch-card-dir{color:var(--gch-accent);transform:translateX(-2px)}" +
  ".gch-card.gch-next:hover .gch-card-dir{transform:translateX(2px)}" +
  ".gch-card-arrow{display:none;font-family:" +
  MONO +
  ";font-size:16px;line-height:1;color:var(--gch-ink);transition:transform .16s cubic-bezier(.16,1,.3,1)}" +
  ".gch-card:active .gch-card-arrow{transform:scale(.9)}" +
  ".gch-root[data-in=false] .gch-card{opacity:0}" +
  ".gch-text{grid-area:text;align-self:end;max-width:520px;padding-bottom:6px}" +
  ".gch-eyebrow{margin:0 0 clamp(10px,2svh,18px);font-family:" +
  MONO +
  ";font-size:12px;line-height:1.55;color:var(--gch-ink)}" +
  ".gch-word{color:var(--gch-accent);font-weight:500}" +
  ".gch-h{margin:0;font-weight:400;font-size:clamp(28px,3.35vw,52px);line-height:1.05;letter-spacing:-.026em;text-wrap:balance}" +
  ".gch-h-region{font-style:italic;color:var(--gch-ink)}" +
  ".gch-rule{display:inline-block;width:1.1em;height:1.5px;background:var(--gch-accent);vertical-align:.32em;margin:0 .12em}" +
  ".gch-actions{margin-top:20px;display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px}" +
  ".gch-btn-primary{appearance:none;border:0;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px;background:var(--gch-ink);color:var(--gch-paper);font-family:" +
  SANS +
  ";font-size:13px;font-weight:500;padding:12px 20px;min-height:44px;border-radius:2px;white-space:nowrap;transition:background-color .18s ease,transform .15s cubic-bezier(.16,1,.3,1)}" +
  ".gch-btn-primary:hover{background:var(--gch-accent)}" +
  ".gch-btn-primary:active{transform:scale(.975)}" +
  ".gch-btn-arrow{display:inline-block;transition:transform .18s cubic-bezier(.16,1,.3,1)}" +
  ".gch-btn-primary:hover .gch-btn-arrow{transform:translate(2px,-2px)}" +
  ".gch-btn-link{appearance:none;border:0;border-bottom:1px solid var(--gch-line);background:transparent;padding:8px 0;min-height:44px;cursor:pointer;font-family:" +
  MONO +
  ";font-size:12px;color:var(--gch-ink);white-space:nowrap;transition:color .18s ease,border-color .18s ease}" +
  ".gch-btn-link:hover{color:var(--gch-accent);border-color:var(--gch-accent)}" +
  ".gch-btn-link:hover .gch-btn-arrow-down{transform:translateY(2px)}" +
  ".gch-btn-arrow-down{display:inline-block;transition:transform .18s cubic-bezier(.16,1,.3,1)}" +
  ".gch-btn-primary:focus-visible,.gch-btn-link:focus-visible,.gch-card:focus-visible,.gch-idx-btn:focus-visible{outline:2px solid var(--gch-ink);outline-offset:3px}" +
  ".gch-cap-wrap{grid-area:caption;justify-self:end;align-self:end;width:100%;max-width:260px;padding-bottom:6px;display:flex;flex-direction:column;gap:14px}" +
  ".gch-spec-row{display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding-bottom:9px;border-bottom:1px solid var(--gch-line);font-family:" +
  MONO +
  ";font-size:11.5px}" +
  ".gch-spec{margin:0;color:var(--gch-soft)}" +
  ".gch-price{margin:0;color:var(--gch-ink);font-weight:500;font-variant-numeric:tabular-nums;white-space:nowrap}" +
  ".gch-cap{margin:0;font-family:" +
  MONO +
  ";font-size:12px;line-height:1.6;color:var(--gch-ink)}" +
  ".gch-pager{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:10px;border-top:1px solid var(--gch-line)}" +
  ".gch-dots{display:flex;align-items:center;gap:6px}" +
  ".gch-idx-btn{appearance:none;border:1px solid var(--gch-line);background:transparent;color:var(--gch-soft);font-family:" +
  MONO +
  ";font-size:11.5px;font-variant-numeric:tabular-nums;min-width:40px;height:40px;padding:0 6px;border-radius:2px;cursor:pointer;transition:background-color .16s ease,border-color .16s ease,color .16s ease,transform .14s cubic-bezier(.16,1,.3,1)}" +
  ".gch-idx-btn:hover{border-color:var(--gch-ink);color:var(--gch-ink);transform:translateY(-1px)}" +
  ".gch-idx-btn:active{transform:scale(.94)}" +
  ".gch-idx-btn[data-active=true]{background:var(--gch-ink);border-color:var(--gch-ink);color:var(--gch-paper)}" +
  ".gch-hint{margin:0;font-family:" +
  MONO +
  ";font-size:11px;color:var(--gch-soft)}" +
  ".gch-w{display:inline-block;transition:opacity .62s cubic-bezier(.2,.7,.2,1),filter .62s cubic-bezier(.2,.7,.2,1)}" +
  ".gch-root[data-in=false] .gch-w{opacity:0;filter:blur(10px);transition-duration:.32s;transition-delay:0s!important}" +
  /* Tablet layout (641px - 960px) */
  "@media (max-width:960px){.gch-links{display:none}.gch-meta-hide{display:none}.gch-root{--gch-stage:min(100%,46svh)}" +
  ".gch-meta-strip{padding-top:10px;font-size:11px}" +
  ".gch-main{grid-template-columns:86px minmax(0,1fr) 86px;grid-template-rows:auto auto auto;grid-template-areas:'prev stage next' 'text text text' 'caption caption caption';row-gap:16px;column-gap:10px;padding-top:4px;padding-bottom:24px}" +
  ".gch-stage{min-height:clamp(260px,40svh,350px);border-left:0;border-right:0}" +
  ".gch-loom-bar{top:8px}" +
  ".gch-roof{top:22px}" +
  ".gch-card{width:84px;min-height:80px;padding:6px 4px;font-size:11.5px;margin-top:20px}.gch-card img{width:36px;height:32px}" +
  ".gch-eyebrow{margin-bottom:8px;font-size:11.5px}" +
  ".gch-h{font-size:clamp(26px,6.2vw,36px)}" +
  ".gch-actions{margin-top:14px}" +
  ".gch-text{max-width:none;padding-bottom:2px}" +
  ".gch-cap-wrap{justify-self:start;max-width:none;gap:10px}" +
  ".gch-idx-btn{min-width:44px;height:44px}}" +
  /* Phone layout (<= 640px): full-width loom stage + floating 44px chevrons + full-width primary CTA */
  "@media (max-width:640px){.gch-main{grid-template-columns:minmax(0,1fr);grid-template-areas:'stage' 'text' 'caption';row-gap:14px;column-gap:0;padding-inline:16px}" +
  ".gch-stage{min-height:clamp(250px,38svh,325px)}" +
  ".gch-loom-bar{left:18%;right:18%}" +
  ".gch-card{position:absolute;top:14px;left:16px;margin-top:0;z-index:5;width:44px;min-height:44px;height:44px;padding:0;gap:0;border-radius:2px;background:rgba(251,248,241,.88)}" +
  ".gch-card.gch-next{left:auto;right:16px}" +
  ".gch-card img,.gch-card-dir,.gch-card-name{display:none}" +
  ".gch-card-arrow{display:inline-block}" +
  ".gch-actions{flex-direction:column;align-items:stretch;gap:8px}" +
  ".gch-btn-primary{width:100%}" +
  ".gch-btn-link{align-self:center}}" +
  "@media (prefers-reduced-motion:reduce){.gch-w,.gch-card,.gch-roof img,.gch-btn-arrow,.gch-btn-arrow-down{transition:opacity .2s linear!important;transition-delay:0s!important;transform:none!important}.gch-root[data-in=false] .gch-w{filter:none}}"

const EXIT_MS = 400
const SWAP_MS = 560
const TEXT_MS = 600
const ENTER_AT = 830
const ENTER_MS = 520

export default function GlyphCurtainHero({
  destinations = COLOMBIAN_LOOM_EDITIONS,
  initialIndex = 0,
  brand = "Opua Mesa",
  links = [
    { label: "El Telar", href: "#inicio" },
    { label: "Colección", href: "#coleccion" },
    { label: "Simbología", href: "#simbologia" },
    { label: "Oficio", href: "#oficio" },
  ],
  cta = "Encargar pieza",
  onCta,
  onExplore,
  onViewCatalog,
  onChange,
  hideNav = false,
  height = "calc(100svh - 64px)",
  fontHref = null,
  className,
}: GlyphCurtainHeroProps) {
  const count = destinations.length
  const wrap = React.useCallback((i: number) => ((i % count) + count) % count, [count])
  const [index, setIndex] = React.useState(() => wrap(initialIndex))
  const [textIn, setTextIn] = React.useState(true)
  const dest = destinations[index]
  const prev = destinations[wrap(index - 1)]
  const next = destinations[wrap(index + 1)]

  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const stageRef = React.useRef<HTMLDivElement | null>(null)
  const barRef = React.useRef<HTMLDivElement | null>(null)
  const roofRef = React.useRef<HTMLDivElement | null>(null)
  const blurRef = React.useRef<SVGFEGaussianBlurElement | null>(null)
  const swipeRef = React.useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  })

  const sim = React.useRef({
    strands: [] as Strand[],
    cords: [] as { x: number; topY: number; bottomY: number }[],
    dest,
    font: "",
    fs: 11,
    offset: 0,
    sway: 0,
    swayTarget: 0,
    bob: 0,
    bobVel: 0,
    anim: null as null | { from: number; to: number; start: number; dur: number; out: boolean },
    pointer: { x: 0, y: 0, r: 0, on: false } as Pointer,
    aim: { x: 0, y: 0, on: false, fresh: true },
    radius: 44,
    lastDx: 0,
    busy: false,
    reduced: false,
    dirty: true,
    w: 0,
    h: 0,
    timers: [] as number[],
  })

  const filterId = "gch-mb-" + React.useId().replace(/[^a-zA-Z0-9]/g, "")

  /** Acoustic pluck ripple radiating smoothly from the center of the loom curtain. */
  const triggerPluckRipple = React.useCallback((strength = 1, originX?: number) => {
    const s = sim.current
    if (s.reduced) return
    s.bobVel += 1.6 * strength
    const midIdx = (s.strands.length - 1) / 2
    for (let idx = 0; idx < s.strands.length; idx++) {
      const st = s.strands[idx]
      const dist =
        originX !== undefined
          ? (st.ax - originX) / 65
          : (idx - midIdx) * 0.42
      const wave = Math.sin(dist * 1.15) * Math.exp(-Math.abs(dist) * 0.16) * 2.1 * strength
      for (let i = 1; i < st.v.length; i++) {
        st.v[i] += wave * (i / st.v.length)
      }
    }
    s.dirty = true
  }, [])

  const build = React.useCallback(() => {
    const root = rootRef.current
    const stage = stageRef.current
    const roof = roofRef.current
    const bar = barRef.current
    if (!root || !stage || !roof) return
    const s = sim.current
    const d = s.dest
    const rr = root.getBoundingClientRect()
    const sr = stage.getBoundingClientRect()
    const isCompactStage = sr.height < 350

    const maxRatio = d.roof.maxHeightRatio ?? 0.43
    const maxRoofH = isCompactStage
      ? Math.max(108, Math.min(sr.height * (maxRatio + 0.04), 160))
      : Math.max(164, Math.min(sr.height * maxRatio, 290))

    let rw = sr.width * d.roof.scale
    let rh = (rw * d.roof.height) / d.roof.width
    if (rh > maxRoofH) {
      rh = maxRoofH
      rw = (rh * d.roof.width) / d.roof.height
    }
    roof.style.width = rw.toFixed(1) + "px"
    roof.style.marginLeft = (-rw / 2).toFixed(1) + "px"

    const roofTopLocal = roof.offsetTop
    const roofLeft = sr.left - rr.left + sr.width / 2 - rw / 2
    const roofTop = sr.top - rr.top + roofTopLocal

    // Compute exact suspension cords from wooden loom bar down to each piece's top clasps/hooks
    const barBottom = bar
      ? bar.getBoundingClientRect().bottom - rr.top - 2
      : sr.top - rr.top + 14
    s.cords = d.hangPoints.map((hp) => ({
      x: roofLeft + hp.x * rw,
      topY: barBottom,
      bottomY: roofTop + hp.y * rh + 4,
    }))

    const fs = isCompactStage
      ? 9.2
      : Math.max(9.5, Math.min(11.2, Math.round((sr.width / 48) * 2) / 2))
    const seg = fs * 1.24
    const bottomY = sr.bottom - rr.top - 10

    const anchors = buildSilhouetteAnchors(
      d.silhouette,
      roofLeft,
      roofTop,
      rw,
      rh,
      d.roof.span,
      seg,
      bottomY,
      fs
    )

    s.fs = fs
    s.font = "500 " + fs + "px 'IBM Plex Mono', ui-monospace, Menlo, monospace"
    s.lastDx = 0
    s.strands = makeStrandsFromAnchors(anchors, seg, d.glyphs)
    s.radius = Math.max(28, Math.min(52, sr.width * 0.095))
    s.dirty = true
  }, [])

  React.useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    if (!root || !canvas) return
    const s = sim.current
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    s.reduced = mq.matches
    const onMq = () => {
      s.reduced = mq.matches
      build()
    }
    mq.addEventListener("change", onMq)

    const ctx = canvas.getContext("2d")
    let ink = "#1f1b16"
    let threadColor = "rgba(31, 27, 22, 0.24)"
    let shadowColor = "rgba(46, 34, 18, 0.11)"
    const readInk = () => {
      const cs = getComputedStyle(root)
      ink = cs.getPropertyValue("--gch-ink").trim() || ink
      threadColor = cs.getPropertyValue("--gch-thread").trim() || threadColor
      shadowColor = cs.getPropertyValue("--gch-shadow").trim() || shadowColor
      s.dirty = true
    }

    const resize = () => {
      const r = root.getBoundingClientRect()
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      s.w = r.width
      s.h = r.height
      canvas.width = Math.round(r.width * dpr)
      canvas.height = Math.round(r.height * dpr)
      readInk()
      build()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(root)
    const mo = new MutationObserver(readInk)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    resize()
    triggerPluckRipple(0.95)

    let visible = true
    const io = new IntersectionObserver((e) => {
      visible = e[0].isIntersecting
    })
    io.observe(root)

    let raf = 0
    let acc = 0
    let prevT = performance.now()
    let t = 0
    let frame = 0
    let alpha = 1
    let RX = new Float32Array(64)
    let RY = new Float32Array(64)

    const tick = () => {
      const now = performance.now()
      raf = requestAnimationFrame(tick)
      const dtMs = Math.min(64, now - prevT)
      prevT = now
      if (!visible || !ctx) return
      frame++
      if (frame % 90 === 0) readInk()

      let vel = 0
      if (s.anim) {
        const a = s.anim
        const k = Math.min(1, (now - a.start) / a.dur)
        const e = a.out ? easeIn(k) : easeOut(k)
        const o = a.from + (a.to - a.from) * e
        vel = (o - s.offset) / Math.max(1, dtMs)
        s.offset = o
        if (k >= 1) s.anim = null
        s.dirty = true
      }

      if (!s.reduced) {
        // Subtle damped pendulum sway + vertical bob on the hanging jewelry piece
        s.sway += (s.swayTarget - s.sway) * 0.08
        s.bobVel = (s.bobVel - s.bob * 0.16) * 0.82
        s.bob += s.bobVel
      } else {
        s.sway = 0
        s.bob = 0
      }

      if (roofRef.current) {
        const rot = s.anim ? Math.max(-5, Math.min(5, -vel * 1.4)) : s.sway
        roofRef.current.style.transform =
          "translate3d(" +
          s.offset.toFixed(2) +
          "px," +
          s.bob.toFixed(2) +
          "px,0) rotate(" +
          rot.toFixed(2) +
          "deg)"
      }
      if (blurRef.current) {
        blurRef.current.setAttribute(
          "stdDeviation",
          Math.min(14, Math.abs(vel) * 2.2).toFixed(2) + " 0"
        )
      }

      if (!s.reduced) {
        acc += dtMs / 1000
        let steps = 0
        const p = s.pointer
        const aim = s.aim
        while (acc >= 1 / 60 && steps < 8) {
          t += 1 / 60
          for (const st of s.strands) {
            for (let i = 0; i < st.x.length; i++) {
              st.ox[i] = st.x[i] - s.lastDx
              st.oy[i] = st.y[i]
            }
          }
          if (aim.fresh && aim.on) {
            p.x = aim.x
            p.y = aim.y
            aim.fresh = false
          }
          const gx = p.x + (aim.x - p.x) * 0.32
          const gy = p.y + (aim.y - p.y) * 0.32
          p.r += ((aim.on ? s.radius : 0) - p.r) * 0.17
          p.on = p.r > 0.5
          const sub = Math.min(
            6,
            Math.max(1, Math.ceil(Math.hypot(gx - p.x, gy - p.y) / (s.radius * 0.48)))
          )
          const fx = p.x
          const fy = p.y
          for (let k = 1; k <= sub; k++) {
            p.x = fx + ((gx - fx) * k) / sub
            p.y = fy + ((gy - fy) * k) / sub
            stepStrands(s.strands, s.offset, t, 44, p, k === sub)
          }
          s.lastDx = s.offset
          acc -= 1 / 60
          steps++
        }
        if (steps === 8) acc = 0
        alpha = Math.min(1, acc * 60)
        s.dirty = true
      } else if (s.dirty) {
        for (const st of s.strands) {
          for (let i = 0; i < st.x.length; i++) {
            st.x[i] = st.ox[i] = st.ax
            st.y[i] = st.oy[i] = st.ay + i * st.seg
          }
        }
        s.lastDx = 0
        alpha = 1
      }

      if (!s.dirty) return
      s.dirty = false
      const dpr = canvas.width / Math.max(1, s.w)
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const palette =
        s.dest.beadColors && s.dest.beadColors.length > 0
          ? s.dest.beadColors
          : ["#9E3524", "#D09020", "#1F7A8C", "#1F1B16"]

      // 0. Delicate waxed suspension cords connecting wooden loom bar to piece clasps/hooks
      const cordAlpha = Math.max(0, 1 - Math.abs(s.offset) / 140)
      if (cordAlpha > 0.02 && s.cords.length > 0) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        for (const cord of s.cords) {
          const cx = cord.x + s.offset
          const cyBottom = cord.bottomY + s.bob
          if (cyBottom <= cord.topY + 2) continue
          // Soft cord shadow
          ctx.beginPath()
          ctx.moveTo(cx + 2.5, cord.topY)
          ctx.lineTo(cx + 2.5, cyBottom)
          ctx.strokeStyle = shadowColor
          ctx.lineWidth = 1.2
          ctx.globalAlpha = 0.55 * cordAlpha
          ctx.stroke()

          // Waxed thread cord
          ctx.beginPath()
          ctx.moveTo(cx, cord.topY)
          ctx.lineTo(cx, cyBottom)
          ctx.strokeStyle = threadColor
          ctx.lineWidth = 1.15
          ctx.globalAlpha = 0.9 * cordAlpha
          ctx.stroke()

          // Tiny knot on the wooden loom bar
          ctx.fillStyle = palette[0]
          ctx.globalAlpha = 0.85 * cordAlpha
          ctx.beginPath()
          ctx.arc(cx, cord.topY + 1.5, 2.2, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      ctx.font = s.font
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"

      for (const st of s.strands) {
        const n = st.x.length
        if (RX.length < n) {
          RX = new Float32Array(n)
          RY = new Float32Array(n)
        }
        for (let i = 0; i < n; i++) {
          RX[i] = st.ox[i] + (st.x[i] - s.lastDx - st.ox[i]) * alpha + s.offset
          RY[i] = st.oy[i] + (st.y[i] - st.oy[i]) * alpha + s.bob * Math.max(0, 1 - i * 0.14)
        }

        // 1. Soft ambient paper shadow cast by each hanging warp thread
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        ctx.beginPath()
        ctx.moveTo(RX[0] + 4, RY[0] + 2)
        for (let i = 1; i < n; i++) ctx.lineTo(RX[i] + 4, RY[i] + 3)
        ctx.strokeStyle = shadowColor
        ctx.lineWidth = 1.15
        ctx.globalAlpha = 0.6
        ctx.stroke()

        // 2. Crisp tensioned cotton/waxed-nylon warp thread with soft top seam gradient
        const grad = ctx.createLinearGradient(RX[0], RY[0], RX[0], RY[Math.min(3, n - 1)])
        grad.addColorStop(0, "rgba(31, 27, 22, 0.36)")
        grad.addColorStop(1, threadColor)
        ctx.beginPath()
        ctx.moveTo(RX[0], RY[0])
        for (let i = 1; i < n; i++) ctx.lineTo(RX[i], RY[i])
        ctx.strokeStyle = grad
        ctx.lineWidth = 0.95
        ctx.globalAlpha = 1
        ctx.stroke()

        // 3. Woven Czech glass beads (with kinetic glass glint) + poetic script glyphs
        for (let i = 1; i < n; i++) {
          const a = i === 0 ? 0 : i - 1
          const b = i === n - 1 ? n - 1 : i + 1
          const ang = -Math.atan2(RX[b] - RX[a], RY[b] - RY[a])
          const c = Math.cos(ang) * dpr
          const sn = Math.sin(ang) * dpr

          const beadIdx = wovenBeadColorIndex(st.col, st.cols, i)
          if (beadIdx >= 0) {
            const beadColor = palette[beadIdx % palette.length]
            const swingSpeed = Math.min(1, Math.abs(st.v[i]) * 0.45)
            ctx.setTransform(c, sn, -sn, c, RX[i] * dpr, RY[i] * dpr)
            ctx.fillStyle = beadColor
            ctx.globalAlpha = 0.94
            ctx.beginPath()
            ctx.roundRect(-3.5, -2.4, 7.0, 4.8, 2.1)
            ctx.fill()
            // Luminous Czech glass specular highlight intensifies gently as bead catches light in motion
            ctx.fillStyle =
              "rgba(255,250,242," + (0.48 + swingSpeed * 0.42).toFixed(2) + ")"
            ctx.beginPath()
            ctx.ellipse(-1.1, -0.75, 1.35 + swingSpeed * 0.45, 0.72, 0, 0, Math.PI * 2)
            ctx.fill()
            continue
          }

          const ch = st.chars[i]
          if (!ch || ch === " ") continue
          ctx.setTransform(c, sn, -sn, c, RX[i] * dpr, RY[i] * dpr)
          ctx.fillStyle = ink
          ctx.globalAlpha = i >= n - 2 ? 0.5 : 0.78
          ctx.fillText(ch, 0, 0)
        }

        // 4. Weighted artisan fringe tassel at tip
        const last = n - 1
        const tipAng = -Math.atan2(
          RX[last] - RX[Math.max(0, last - 1)],
          RY[last] - RY[Math.max(0, last - 1)]
        )
        const tc = Math.cos(tipAng) * dpr
        const tsn = Math.sin(tipAng) * dpr
        ctx.setTransform(tc, tsn, -tsn, tc, RX[last] * dpr, (RY[last] + st.seg * 0.4) * dpr)

        ctx.fillStyle = palette[st.col % palette.length]
        ctx.globalAlpha = 0.88
        ctx.beginPath()
        ctx.arc(0, 0, 2.0, 0, Math.PI * 2)
        ctx.fill()

        ctx.strokeStyle = threadColor
        ctx.lineWidth = 0.85
        ctx.globalAlpha = 0.9
        ctx.beginPath()
        ctx.moveTo(0, 2)
        ctx.lineTo(-2.5, 10)
        ctx.moveTo(0, 2)
        ctx.lineTo(0, 11.5)
        ctx.moveTo(0, 2)
        ctx.lineTo(2.5, 10)
        ctx.stroke()
      }
    }

    raf = requestAnimationFrame(tick)

    const isInsideStage = (clientX: number, clientY: number) => {
      const stage = stageRef.current
      if (!stage) return true
      const sr = stage.getBoundingClientRect()
      return (
        clientX >= sr.left &&
        clientX <= sr.right &&
        clientY >= sr.top &&
        clientY <= sr.bottom
      )
    }

    const move = (e: PointerEvent) => {
      const stage = stageRef.current
      if (e.pointerType === "touch") {
        if (e.buttons <= 0 || !isInsideStage(e.clientX, e.clientY)) {
          s.aim.on = false
          s.swayTarget = 0
          return
        }
      } else if (stage) {
        const sr = stage.getBoundingClientRect()
        if (e.clientX >= sr.left && e.clientX <= sr.right && e.clientY >= sr.top && e.clientY <= sr.bottom) {
          const normX = ((e.clientX - sr.left) / Math.max(1, sr.width)) * 2 - 1
          s.swayTarget = normX * 1.45
        } else {
          s.swayTarget = 0
        }
      }

      const r = root.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      const aim = s.aim
      if (!aim.on) aim.fresh = s.pointer.r < 0.5
      aim.x = x
      aim.y = y
      aim.on = true
    }

    const down = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        if (!isInsideStage(e.clientX, e.clientY)) return
        const r = root.getBoundingClientRect()
        s.aim.fresh = true
        s.aim.x = e.clientX - r.left
        s.aim.y = e.clientY - r.top
        s.aim.on = true
        s.timers.push(
          window.setTimeout(() => {
            s.aim.on = false
          }, 420)
        )
      }
    }

    const leave = () => {
      s.aim.on = false
      s.swayTarget = 0
    }

    root.addEventListener("pointermove", move)
    root.addEventListener("pointerdown", down)
    root.addEventListener("pointerleave", leave)
    root.addEventListener("pointercancel", leave)
    root.addEventListener("pointerup", leave)

    const fonts = document.fonts
    const loaded = () => {
      s.dirty = true
    }
    fonts && fonts.addEventListener("loadingdone", loaded)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      mo.disconnect()
      io.disconnect()
      mq.removeEventListener("change", onMq)
      root.removeEventListener("pointermove", move)
      root.removeEventListener("pointerdown", down)
      root.removeEventListener("pointerleave", leave)
      root.removeEventListener("pointercancel", leave)
      root.removeEventListener("pointerup", leave)
      fonts && fonts.removeEventListener("loadingdone", loaded)
      for (const id of s.timers) clearTimeout(id)
    }
  }, [build, triggerPluckRipple])

  React.useEffect(() => {
    for (const d of destinations) {
      const im = new Image()
      im.src = d.roof.src
    }
  }, [destinations])

  const transitionTo = React.useCallback(
    (toIndex: number, dir: number) => {
      const s = sim.current
      if (s.busy) return
      const to = wrap(toIndex)
      if (to === index) return
      const root = rootRef.current
      const roof = roofRef.current
      if (!root || !roof) return
      if (s.reduced) {
        setTextIn(false)
        s.timers.push(
          window.setTimeout(() => {
            s.dest = destinations[to]
            setIndex(to)
            onChange && onChange(to)
            requestAnimationFrame(() => {
              build()
              setTextIn(true)
            })
          }, 180)
        )
        return
      }
      s.busy = true
      const rr = root.getBoundingClientRect()
      const fr = roof.getBoundingClientRect()
      const restLeft = fr.left - rr.left - s.offset
      const w = fr.width
      const off = dir > 0 ? -(restLeft + w + 120) : rr.width - restLeft + 120
      const start = performance.now()
      s.anim = { from: 0, to: off, start, dur: EXIT_MS, out: true }
      setTextIn(false)
      s.timers.push(
        window.setTimeout(() => {
          s.dest = destinations[to]
          setIndex(to)
          onChange && onChange(to)
        }, SWAP_MS)
      )
      s.timers.push(
        window.setTimeout(() => {
          build()
          const r2 = root.getBoundingClientRect()
          const f2 = roof.getBoundingClientRect()
          const rest2 = f2.left - r2.left - s.offset
          const enter = dir > 0 ? r2.width - rest2 + 120 : -(rest2 + f2.width + 120)
          s.offset = enter
          for (const st of s.strands) {
            for (let i = 0; i < st.x.length; i++) {
              st.u[i] = 0
              st.v[i] = 0
              st.x[i] = st.ax + enter
              st.ox[i] = st.ax
              st.oy[i] = st.y[i]
            }
          }
          s.lastDx = enter
          setTextIn(true)
        }, TEXT_MS)
      )
      s.timers.push(
        window.setTimeout(() => {
          s.anim = { from: s.offset, to: 0, start: performance.now(), dur: ENTER_MS, out: false }
        }, ENTER_AT)
      )
      s.timers.push(
        window.setTimeout(() => {
          s.busy = false
          triggerPluckRipple(0.65)
        }, ENTER_AT + ENTER_MS)
      )
    },
    [index, destinations, build, onChange, wrap, triggerPluckRipple]
  )

  const go = React.useCallback(
    (dir: number) => transitionTo(index + dir, dir),
    [index, transitionTo]
  )

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(1)
    else if (e.key === "ArrowLeft") go(-1)
  }

  const onTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return
    swipeRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      active: true,
    }
  }

  const onTouchEnd = (e: React.TouchEvent) => {
    if (!swipeRef.current.active || e.changedTouches.length !== 1) return
    const dx = e.changedTouches[0].clientX - swipeRef.current.x
    const dy = e.changedTouches[0].clientY - swipeRef.current.y
    swipeRef.current.active = false
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      go(dx < 0 ? 1 : -1)
    }
  }

  const handlePiecePluck = (e: React.MouseEvent<HTMLDivElement>) => {
    const root = rootRef.current
    if (!root) {
      triggerPluckRipple(1.15)
      return
    }
    const rr = root.getBoundingClientRect()
    triggerPluckRipple(1.15, e.clientX - rr.left)
  }

  const words = dest.headline.split(" ")
  const cap = dest.caption.split(" ")
  let n = 0
  const delay = () => ({ transitionDelay: 45 + n++ * 82 + "ms" })

  return (
    <section
      id="inicio"
      ref={rootRef}
      tabIndex={0}
      className={"gch-root" + (className ? " " + className : "")}
      style={{ minHeight: height }}
      data-in={textIn ? "true" : "false"}
      aria-roledescription="carousel"
      aria-label="Ediciones de tejido colombiano Opua Mesa. Usa flechas izquierda o derecha para cambiar de pieza."
      onKeyDown={onKey}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <style>{css}</style>
      {fontHref && <link rel="stylesheet" href={fontHref} />}
      <div
        className="gch-glow-tint"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 42% 46% at 50% 30%, " +
            (dest.glowTint || "rgba(208,144,32,0.12)") +
            ", transparent 70%)",
        }}
      />
      <div className="gch-glow" aria-hidden="true" />
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <filter id={filterId} x="-20%" y="-10%" width="140%" height="120%">
          <feGaussianBlur ref={blurRef} stdDeviation="0 0" />
        </filter>
      </svg>
      <canvas ref={canvasRef} className="gch-canvas" aria-hidden="true" />

      {!hideNav ? (
        <nav className="gch-nav" aria-label="Navegación principal">
          <div className="gch-navl">
            <span className="gch-brand">{brand}</span>
            <ul className="gch-links">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <button type="button" className="gch-cta" onClick={onCta}>
            {cta}
          </button>
        </nav>
      ) : (
        <div className="gch-meta-strip">
          <span>{dest.region || "San Antonio, Santiago de Cali · Colombia"}</span>
          <span className="gch-meta-hide">
            Pasa por los hilos o toca la pieza · ← → para girar el telar
          </span>
        </div>
      )}

      <div className="gch-main">
        <button
          type="button"
          className="gch-card"
          onClick={() => go(-1)}
          aria-label={"Tejido anterior: " + prev.name}
        >
          <span className="gch-card-arrow" aria-hidden="true">←</span>
          <span className="gch-card-dir">← Ant.</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={prev.roof.src}
            alt=""
            width={46}
            height={40}
            style={{ maxWidth: "none" }}
            referrerPolicy="no-referrer"
          />
          <span className="gch-card-name">{prev.name}</span>
        </button>

        <div ref={stageRef} className="gch-stage">
          <div ref={barRef} className="gch-loom-bar" aria-hidden="true" />
          <div
            ref={roofRef}
            className="gch-roof"
            role="button"
            tabIndex={0}
            aria-label={`Hacer vibrar los hilos de ${dest.name}`}
            onClick={handlePiecePluck}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                triggerPluckRipple(1.2)
              }
            }}
            style={{ filter: "url(#" + filterId + ")" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={dest.roof.src}
              alt={dest.name + " — tejido artesanal Opua Mesa"}
              width={dest.roof.width}
              height={dest.roof.height}
              style={{ maxWidth: "none" }}
              draggable={false}
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <button
          type="button"
          className="gch-card gch-next"
          onClick={() => go(1)}
          aria-label={"Siguiente tejido: " + next.name}
        >
          <span className="gch-card-arrow" aria-hidden="true">→</span>
          <span className="gch-card-dir">Sig. →</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={next.roof.src}
            alt=""
            width={46}
            height={40}
            style={{ maxWidth: "none" }}
            referrerPolicy="no-referrer"
          />
          <span className="gch-card-name">{next.name}</span>
        </button>

        <div className="gch-text" aria-live="polite">
          <p className="gch-eyebrow">
            <span className="gch-w gch-word" style={delay()}>
              {dest.word}
            </span>{" "}
            {dest.gloss.split(" ").map((w, i) => (
              <React.Fragment key={dest.name + "g" + i}>
                <span className="gch-w" style={{ transitionDelay: 50 + i * 20 + "ms" }}>
                  {w}
                </span>{" "}
              </React.Fragment>
            ))}
          </p>
          <h1 className="gch-h">
            <span className="gch-w gch-h-region" style={delay()}>
              {dest.name}
            </span>{" "}
            <span className="gch-w" style={delay()}>
              <span className="gch-rule" />
            </span>{" "}
            {words.map((w, i) => (
              <React.Fragment key={dest.name + i}>
                <span className="gch-w" style={delay()}>
                  {w}
                </span>{" "}
              </React.Fragment>
            ))}
          </h1>
          <div className="gch-actions">
            <button
              type="button"
              className="gch-btn-primary"
              onClick={() => {
                if (onExplore) {
                  onExplore(dest, index)
                } else {
                  document.getElementById("coleccion")?.scrollIntoView({ behavior: "smooth" })
                }
              }}
            >
              <span>Personalizar esta pieza</span>
              <span className="gch-btn-arrow" aria-hidden="true">↗</span>
            </button>
            <button
              type="button"
              className="gch-btn-link"
              onClick={() => {
                if (onViewCatalog) {
                  onViewCatalog()
                } else {
                  document.getElementById("coleccion")?.scrollIntoView({ behavior: "smooth" })
                }
              }}
            >
              Explorar colección{" "}
              <span className="gch-btn-arrow-down" aria-hidden="true">↓</span>
            </button>
          </div>
        </div>

        <div className="gch-cap-wrap">
          {(dest.craftSpec || dest.priceLabel) && (
            <div className="gch-spec-row">
              <p className="gch-spec">
                <span className="gch-w" style={{ transitionDelay: "200ms" }}>
                  {dest.craftSpec}
                </span>
              </p>
              {dest.priceLabel && (
                <p className="gch-price">
                  <span className="gch-w" style={{ transitionDelay: "240ms" }}>
                    {dest.priceLabel}
                  </span>
                </p>
              )}
            </div>
          )}
          <p className="gch-cap">
            {cap.map((w, i) => (
              <React.Fragment key={dest.name + "c" + i}>
                <span className="gch-w" style={{ transitionDelay: 250 + i * 16 + "ms" }}>
                  {w}
                </span>{" "}
              </React.Fragment>
            ))}
          </p>
          <div className="gch-pager">
            <div className="gch-dots" role="group" aria-label="Seleccionar edición de tejido">
              {destinations.map((d, i) => (
                <button
                  key={d.name}
                  type="button"
                  data-active={i === index}
                  className="gch-idx-btn"
                  onClick={() => transitionTo(i, i > index ? 1 : -1)}
                  aria-label={`Ver edición ${i + 1}: ${d.name}`}
                  aria-current={i === index ? "true" : undefined}
                >
                  0{i + 1}
                </button>
              ))}
            </div>
            <p className="gch-hint">Telar Cali</p>
          </div>
        </div>
      </div>
    </section>
  )
}
