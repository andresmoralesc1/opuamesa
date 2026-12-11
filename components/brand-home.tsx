"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Maximize2,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from "lucide-react";
import { cn, formatCOP, normalizeWhatsAppUrl } from "@/lib/utils";
import {
  TenantShell,
  whatsappLinkFor,
  type TenantMeta,
} from "./tenant-layout";
import GlyphCurtainHero, {
  COLOMBIAN_LOOM_EDITIONS,
  type GlyphCurtainDestination,
} from "@/components/ui/glyph-curtain-hero";
import type { CraftProductItem } from "@/lib/brand-data";

interface OpuaMesaBespokeHomeProps {
  meta: TenantMeta;
  products?: CraftProductItem[];
}

interface BeadPigment {
  id: string;
  colorName: string;
  territory: string;
  meaning: string;
  origin: string;
  hex: string;
  secondaryHex: string;
  accentHex: string;
}

interface WorkshopPhoto {
  id: string;
  src: string;
  alt: string;
  kicker: string;
  title: string;
  detail: string;
}

const BEAD_SYMBOLISM: BeadPigment[] = [
  {
    id: "maiz",
    colorName: "Amarillo Maíz",
    territory: "Sol del Valle del Cauca",
    meaning:
      "Luz solar de la tarde caleña, abundancia de la cosecha y claridad para los nuevos ciclos.",
    origin: "Chaquira Checa Preciosa #10 · Brillo Solar",
    hex: "#C88A1E",
    secondaryHex: "#9E3524",
    accentHex: "#1F1B16",
  },
  {
    id: "pacifico",
    colorName: "Turquesa Pacífico",
    territory: "Río Cali y Litoral",
    meaning:
      "Aguas limpias que bajan de los Farallones, serenidad interior y caminos abiertos.",
    origin: "Chaquira Checa Preciosa #10 · Opaca Mineral",
    hex: "#1F7A8C",
    secondaryHex: "#C88A1E",
    accentHex: "#1F1B16",
  },
  {
    id: "carmesi",
    colorName: "Rojo Carmesí",
    territory: "Arcilla y Fuego Andino",
    meaning:
      "Fuerza vital, pulso del corazón y tejido protector que resguarda el cuerpo en ceremonias.",
    origin: "Chaquira Checa Calibrada · Carmesí Vivo",
    hex: "#9E3524",
    secondaryHex: "#D49B27",
    accentHex: "#2A241E",
  },
  {
    id: "algodon",
    colorName: "Crudo Algodón",
    territory: "Urdimbre y Niebla de Montaña",
    meaning:
      "Pureza del pensamiento, pausa consciente y equilibrio con la memoria de quienes tejieron antes.",
    origin: "Chaquira Checa Porcelana · Tono Natural",
    hex: "#DED5C3",
    secondaryHex: "#9E3524",
    accentHex: "#544C41",
  },
  {
    id: "tierra",
    colorName: "Negro Tierra",
    territory: "Raíz de la Cordillera Occidental",
    meaning:
      "Firmeza en el paso, arraigo profundo y contraste geométrico que sostiene cada rombo.",
    origin: "Chaquira Checa Mate · Alta Precisión",
    hex: "#1F1B16",
    secondaryHex: "#1F7A8C",
    accentHex: "#C88A1E",
  },
];

const WORKSHOP_PHOTOS: WorkshopPhoto[] = [
  {
    id: "telar",
    src: "/media/vendors/opuamesa/pexels-4422245.webp",
    alt: "Manos artesanas tejiendo urdimbre de hilos en telar de madera",
    kicker: "Telar de madera · Urdimbre tensa",
    title: "Entre 12 y 30 horas de concentración por cada pechera",
    detail:
      "Montamos cada urdimbre sobre bastidor de madera en la Colina de San Antonio, ajustando la tensión fila tras fila para garantizar caída ergonómica y durabilidad.",
  },
  {
    id: "capas",
    src: "/media/vendors/opuamesa/pexels-30139741.webp",
    alt: "Detalle de collares ancestrales tejidos en mostacilla policromada",
    kicker: "Joyería ceremonial · Capas policromadas",
    title: "Raíz cultural en capas policromadas",
    detail:
      "Combinamos mostacilla calibrada checa con remates en nácar natural e hilo de algodón crudo para lograr volumen ligero y presencia ceremonial.",
  },
  {
    id: "hebras",
    src: "/media/vendors/opuamesa/pexels-33925037.webp",
    alt: "Manos ajustando hebras de urdimbre blanca sobre bastidor de madera",
    kicker: "Tensión manual · Hilo encerado",
    title: "Hilo encerado y tensión manual",
    detail:
      "Utilizamos hilo nylon y algodón encerado de alta tenacidad para evitar deshilachados y mantener intactos los rombos geométricos con el uso diario.",
  },
  {
    id: "cuentas",
    src: "/media/vendors/opuamesa/pexels-7585824.webp",
    alt: "Selección manual de cuentas sobre bandeja de madera",
    kicker: "Calibración · Preciosa Ornela #10",
    title: "Selección cuenta por cuenta",
    detail:
      "Separamos cada cuenta de vidrio checo sobre bandejas de madera para asegurar uniformidad milimétrica en el color y el ajuste sobre el telar.",
  },
];

const PALETTE_OPTIONS = [
  "Tonos Tierra & Terracota",
  "Sol Maíz & Turquesa Pacífico",
  "Carmesí Ceremonial & Obsidiana",
  "Crudo Algodón Minimalista",
  "Paleta Personalizada por WhatsApp",
];

const COMMISSION_TYPES = [
  {
    id: "pechera",
    label: "Pechera ceremonial",
    detail: "Collar tejido en telar con geometría y paleta a elección",
  },
  {
    id: "conjunto",
    label: "Set de aretes y pulsera",
    detail: "Aretes en fleco y manilla chumbe coordinados",
  },
  {
    id: "regalo",
    label: "Regalo con dedicatoria",
    detail: "Empaque artesanal listo para entregar en Cali o enviar",
  },
  {
    id: "celebracion",
    label: "Bodas o celebraciones",
    detail: "Piezas conmemorativas tejidas bajo pedido especial",
  },
] as const;

type BagEntry = {
  product: CraftProductItem;
  quantity: number;
  palette: string;
};

/**
 * Live geometric loom swatch SVG that re-threads its diamond chaquira pattern
 * when the visitor selects a Colombian pigment in the Symbolism section.
 */
function WovenLoomSwatch({ pigment }: { pigment: BeadPigment }) {
  const [hoveredCol, setHoveredCol] = useState<number | null>(null);
  const cols = 15;
  const rows = 7;
  const centerC = 7;
  const centerR = 3;

  return (
    <div className="w-full overflow-hidden border border-[#1F1B16]/14 bg-[#EAE3D4]/75 p-4 sm:p-5">
      <div className="flex items-center justify-between font-mono text-xs text-[#544C41] mb-3">
        <span>Patrón de telar · Rombo protector</span>
        <span className="tabular-nums">
          {hoveredCol !== null
            ? `Urdimbre ${String(hoveredCol + 1).padStart(2, "0")}`
            : "15 urdimbres × 7 pasadas"}
        </span>
      </div>
      <svg
        viewBox="0 0 310 112"
        className="w-full h-auto block"
        role="img"
        aria-label={`Muestra de tejido geométrico en tono ${pigment.colorName}`}
        onMouseLeave={() => setHoveredCol(null)}
      >
        {Array.from({ length: rows }).map((_, r) => (
          <line
            key={`weft-${r}`}
            x1="8"
            y1={12 + r * 14.5}
            x2="302"
            y2={12 + r * 14.5}
            stroke="rgba(31,27,22,0.18)"
            strokeWidth="0.9"
          />
        ))}
        {Array.from({ length: cols }).map((_, c) => {
          const isHot = hoveredCol === c;
          return (
            <line
              key={`warp-${c}`}
              x1={14 + c * 20}
              y1="4"
              x2={14 + c * 20}
              y2="108"
              stroke={isHot ? pigment.hex : "rgba(31,27,22,0.14)"}
              strokeWidth={isHot ? "1.6" : "0.8"}
              className="transition-colors duration-150"
            />
          );
        })}
        {Array.from({ length: rows }).map((_, r) =>
          Array.from({ length: cols }).map((__, c) => {
            const dist = Math.abs(c - centerC) + Math.abs(r - centerR);
            const sideDist =
              Math.abs((c < 4 ? c : cols - 1 - c) - 1) + Math.abs(r - centerR);
            let fill = "#F6F1E7";
            if (dist === 0 || dist === 1) {
              fill = pigment.hex;
            } else if (dist === 2) {
              fill = pigment.secondaryHex;
            } else if (dist === 3) {
              fill = pigment.accentHex;
            } else if (sideDist <= 1) {
              fill = pigment.hex;
            } else if (sideDist === 2) {
              fill = pigment.secondaryHex;
            }
            const isColActive = hoveredCol === c;
            return (
              <rect
                key={`b-${r}-${c}`}
                x={6.5 + c * 20}
                y={7 + r * 14.5}
                width="15"
                height="10"
                rx="3.2"
                fill={fill}
                stroke={isColActive ? "#1F1B16" : "rgba(31,27,22,0.22)"}
                strokeWidth={isColActive ? "1.1" : "0.65"}
                onMouseEnter={() => setHoveredCol(c)}
                style={{
                  transitionDelay: `${Math.min(180, dist * 20)}ms`,
                  transform: isColActive ? "translateY(-1.5px)" : "translateY(0px)",
                }}
                className="transition-[fill,transform,stroke] duration-200 cursor-crosshair"
              />
            );
          })
        )}
      </svg>
    </div>
  );
}

/**
 * Resilient product image frame following the Zero-Broken-Image Policy.
 */
function CraftImage({
  src,
  alt,
  isCutout,
  className,
}: {
  src: string;
  alt: string;
  isCutout?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center bg-[#EAE3D4] text-[#544C41] p-6 text-center">
        <span className="font-mono text-xs mb-1">Opua Mesa · Telar</span>
        <span className="font-display text-sm text-[#1F1B16]">{alt}</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      loading="lazy"
      className={cn(
        "h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]",
        isCutout ? "object-contain p-6 sm:p-7" : "object-cover",
        className
      )}
    />
  );
}

export function OpuaMesaBespokeHome({
  meta,
  products = [],
}: OpuaMesaBespokeHomeProps) {
  const [activeCategory, setActiveCategory] = useState<string>("Todas");
  const [activeColor, setActiveColor] = useState<BeadPigment>(BEAD_SYMBOLISM[0]);
  const [quickViewProduct, setQuickViewProduct] =
    useState<CraftProductItem | null>(null);
  const [modalPalette, setModalPalette] = useState<string>(PALETTE_OPTIONS[0]);
  const [modalQty, setModalQty] = useState<number>(1);
  const [modalNote, setModalNote] = useState<string>("");

  const [bag, setBag] = useState<BagEntry[]>([]);
  const [bagOpen, setBagOpen] = useState<boolean>(false);
  const [bagBump, setBagBump] = useState<boolean>(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [liveStatus, setLiveStatus] = useState<string>("");

  // Workshop documentary lightbox state
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Custom loom commission builder state
  const [commissionName, setCommissionName] = useState<string>("");
  const [commissionType, setCommissionType] =
    useState<(typeof COMMISSION_TYPES)[number]["id"]>("pechera");
  const [commissionPalette, setCommissionPalette] = useState<string>(
    BEAD_SYMBOLISM[0].colorName
  );
  const [commissionCity, setCommissionCity] = useState<string>(
    "Santiago de Cali (domicilio o taller)"
  );
  const [commissionNote, setCommissionNote] = useState<string>("");
  const [copiedQuote, setCopiedQuote] = useState<boolean>(false);

  // Focus management refs for dialogs
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const quickViewCloseRef = useRef<HTMLButtonElement | null>(null);
  const bagCloseRef = useRef<HTMLButtonElement | null>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement | null>(null);

  const anyOverlayOpen =
    Boolean(quickViewProduct) || bagOpen || lightboxIdx !== null;

  // Body scroll lock + focus restore whenever any modal/drawer/lightbox opens
  useEffect(() => {
    if (!anyOverlayOpen) return;
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    requestAnimationFrame(() => {
      if (quickViewProduct) quickViewCloseRef.current?.focus();
      else if (bagOpen) bagCloseRef.current?.focus();
      else if (lightboxIdx !== null) lightboxCloseRef.current?.focus();
    });

    return () => {
      document.body.style.overflow = prevOverflow;
      lastFocusedRef.current?.focus?.();
    };
  }, [anyOverlayOpen, quickViewProduct, bagOpen, lightboxIdx]);

  // Persist user's craft selection locally (UI convenience, non-account)
  useEffect(() => {
    try {
      const saved = localStorage.getItem("opuamesa_selection_v1");
      if (saved) {
        const parsed = JSON.parse(saved) as {
          id: string;
          quantity: number;
          palette: string;
        }[];
        const hydrated: BagEntry[] = [];
        for (const item of parsed) {
          const found = products.find((p) => p.id === item.id);
          if (found) {
            hydrated.push({
              product: found,
              quantity: Math.max(1, item.quantity || 1),
              palette: item.palette || PALETTE_OPTIONS[0],
            });
          }
        }
        if (hydrated.length > 0) setBag(hydrated);
      }
    } catch {
      // Ignore storage errors
    }
  }, [products]);

  const persistBag = (next: BagEntry[]) => {
    setBag(next);
    try {
      localStorage.setItem(
        "opuamesa_selection_v1",
        JSON.stringify(
          next.map((b) => ({
            id: b.product.id,
            quantity: b.quantity,
            palette: b.palette,
          }))
        )
      );
    } catch {
      // Ignore
    }
  };

  const addToBag = (
    product: CraftProductItem,
    quantity = 1,
    palette = PALETTE_OPTIONS[0]
  ) => {
    const existingIdx = bag.findIndex(
      (b) => b.product.id === product.id && b.palette === palette
    );
    if (existingIdx >= 0) {
      const updated = bag.map((entry, idx) =>
        idx === existingIdx
          ? { ...entry, quantity: Math.min(10, entry.quantity + quantity) }
          : entry
      );
      persistBag(updated);
    } else {
      persistBag([...bag, { product, quantity, palette }]);
    }
    setJustAddedId(product.id);
    setBagBump(false);
    requestAnimationFrame(() => setBagBump(true));
    setLiveStatus(`${product.title} añadida a tu bolsa de taller.`);
    window.setTimeout(() => setBagBump(false), 320);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1700);
  };

  const updateBagQty = (index: number, delta: number) => {
    const next = bag
      .map((entry, i) =>
        i === index ? { ...entry, quantity: entry.quantity + delta } : entry
      )
      .filter((entry) => entry.quantity > 0);
    persistBag(next);
  };

  const removeFromBag = (index: number) => {
    persistBag(bag.filter((_, i) => i !== index));
  };

  const totalBagCount = useMemo(
    () => bag.reduce((sum, item) => sum + item.quantity, 0),
    [bag]
  );

  const totalBagCents = useMemo(
    () =>
      bag.reduce(
        (sum, item) => sum + item.product.priceCents * item.quantity,
        0
      ),
    [bag]
  );

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(products.map((p) => p.category).filter(Boolean) as string[])
    );
    return ["Todas", ...unique];
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "Todas") return products;
    return products.filter((p) => p.category === activeCategory);
  }, [products, activeCategory]);

  // Global keyboard shortcuts for Escape and Lightbox arrow navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setQuickViewProduct(null);
        setBagOpen(false);
        setLightboxIdx(null);
      } else if (lightboxIdx !== null && e.key === "ArrowRight") {
        setLightboxIdx((i) =>
          i === null ? null : (i + 1) % WORKSHOP_PHOTOS.length
        );
      } else if (lightboxIdx !== null && e.key === "ArrowLeft") {
        setLightboxIdx((i) =>
          i === null
            ? null
            : (i - 1 + WORKSHOP_PHOTOS.length) % WORKSHOP_PHOTOS.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx]);

  const openQuickView = (product: CraftProductItem) => {
    setQuickViewProduct(product);
    setModalQty(1);
    setModalPalette(PALETTE_OPTIONS[0]);
    setModalNote("");
  };

  const handleHeroExplore = (dest: GlyphCurtainDestination) => {
    const matched = products.find((p) => p.id === dest.id);
    if (matched) {
      openQuickView(matched);
      return;
    }
    document.getElementById("coleccion")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleHeroViewCatalog = () => {
    document.getElementById("coleccion")?.scrollIntoView({ behavior: "smooth" });
  };

  const commissionObj =
    COMMISSION_TYPES.find((c) => c.id === commissionType) ||
    COMMISSION_TYPES[0];

  const commissionMessage = useMemo(() => {
    const greetingName = commissionName.trim()
      ? ` Soy ${commissionName.trim()}.`
      : "";
    const detail = commissionNote.trim()
      ? commissionNote.trim()
      : "Me gustaría recibir asesoría de medidas, tiempos de telar y disponibilidad.";
    return `¡Hola ${meta.title}!${greetingName} Escribo desde tu vitrina artesanal para iniciar un encargo en telar:\n\n• Tipo de pieza: ${commissionObj.label}\n• Tono o simbología principal: ${commissionPalette}\n• Ciudad de entrega: ${commissionCity}\n• Notas del encargo: ${detail}\n\n¿Me confirmas tiempos de elaboración y cotización en COP? ¡Gracias!`;
  }, [
    meta.title,
    commissionName,
    commissionObj.label,
    commissionPalette,
    commissionCity,
    commissionNote,
  ]);

  const commissionWaUrl =
    normalizeWhatsAppUrl(meta.whatsappPhone, commissionMessage) || "#";

  const bagWhatsAppUrl = useMemo(() => {
    if (bag.length === 0) return "#";
    const lines = bag
      .map(
        (b) =>
          `• ${b.quantity}× ${b.product.title} (${b.palette}) — ${formatCOP(
            b.product.priceCents * b.quantity
          )} COP`
      )
      .join("\n");
    const msg = `¡Hola ${meta.title}! Quiero confirmar disponibilidad de esta selección de tu taller:\n\n${lines}\n\nTotal estimado: ${formatCOP(
      totalBagCents
    )} COP\n\n¿Podemos coordinar entrega en Cali o envío nacional? ¡Muchas gracias!`;
    return normalizeWhatsAppUrl(meta.whatsappPhone, msg) || "#";
  }, [bag, meta.title, meta.whatsappPhone, totalBagCents]);

  const handleCopyCommission = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(commissionMessage);
      setCopiedQuote(true);
      setLiveStatus("Resumen del encargo copiado al portapapeles.");
      window.setTimeout(() => setCopiedQuote(false), 2200);
    }
  };

  const activeLightboxPhoto =
    lightboxIdx !== null ? WORKSHOP_PHOTOS[lightboxIdx] : null;

  return (
    <TenantShell meta={meta} hideFloatingWhatsApp>
      {/* Screen-reader live announcer for bag additions & copy feedback */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveStatus}
      </div>

      {/* 1. INTERACTIVE COLOMBIAN THREAD & CHAQUIRA CURTAIN HERO */}
      <div className="border-b border-[#1F1B16]/14">
        <GlyphCurtainHero
          destinations={COLOMBIAN_LOOM_EDITIONS}
          initialIndex={0}
          hideNav
          height="calc(100svh - 64px)"
          onExplore={handleHeroExplore}
          onViewCatalog={handleHeroViewCatalog}
        />
      </div>

      {/* 2. COLECCIÓN DEL TALLER — Curated 3-Column Monograph Storefront */}
      <section
        id="coleccion"
        className="py-20 sm:py-28 bg-[#F3EDE1] border-b border-[#1F1B16]/14"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#1F1B16]/14">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#9E3524] mb-2">
                01. Catálogo del telar · San Antonio, Cali
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.025em] leading-[1.08] text-[#1F1B16] [text-wrap:balance]">
                Piezas tejidas hilo por hilo para ceremonia y uso diario
              </h2>
            </div>

            {/* Interactive Category Filter Bar + Selection Bag Trigger */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 w-full lg:w-auto">
              <div
                role="tablist"
                aria-label="Filtrar piezas por categoría"
                className="flex items-center flex-nowrap max-w-full overflow-x-auto border border-[#1F1B16]/18 bg-[#EAE3D4]/70 p-1 rounded-[2px]"
              >
                {categories.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(cat)}
                      className={cn(
                        "px-3.5 py-2 min-h-[40px] font-mono text-xs transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer rounded-[1px]",
                        active
                          ? "bg-[#1F1B16] text-[#EAE3D4]"
                          : "text-[#544C41] hover:text-[#1F1B16]"
                      )}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setBagOpen(true)}
                className={cn(
                  "tactile-press inline-flex items-center justify-center sm:justify-start gap-2 border border-[#1F1B16] bg-[#FBF8F1] hover:bg-[#1F1B16] hover:text-[#EAE3D4] text-[#1F1B16] px-4 py-2 min-h-[44px] font-mono text-xs whitespace-nowrap shrink-0 cursor-pointer rounded-[2px] self-start sm:self-auto",
                  bagBump && "animate-bag-bump"
                )}
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Bolsa</span>
                <span className="tabular-nums">({totalBagCount})</span>
              </button>
            </div>
          </div>

          {/* 3-Column Product Grid */}
          <div className="mt-12 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const photo = product.photos?.[0]?.url || "";
              const inBagQty = bag
                .filter((b) => b.product.id === product.id)
                .reduce((sum, b) => sum + b.quantity, 0);
              const isJustAdded = justAddedId === product.id;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col justify-between bg-[#FBF8F1] border border-[#1F1B16]/14 transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-[#1F1B16]/28 hover:shadow-[0_14px_28px_-18px_rgba(31,27,22,0.25)]"
                >
                  {/* Uniform 4:3 Editorial Frame */}
                  <button
                    type="button"
                    onClick={() => openQuickView(product)}
                    aria-label={`Ver detalles y personalizar ${product.title}`}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE3D4]/75 border-b border-[#1F1B16]/10 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1F1B16]"
                  >
                    <CraftImage
                      src={photo}
                      alt={product.title}
                      isCutout={product.isCutout}
                    />
                  </button>

                  {/* Product Metadata & Actions */}
                  <div className="p-4 sm:p-6 flex flex-1 flex-col justify-between gap-5">
                    <div>
                      <p className="font-mono text-xs text-[#544C41] mb-2">
                        {product.category}
                        <span aria-hidden="true"> · </span>
                        {product.craftTime}
                      </p>

                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-3">
                        <h3 className="font-display text-xl font-medium leading-snug text-[#1F1B16]">
                          <button
                            type="button"
                            onClick={() => openQuickView(product)}
                            className="text-left hover:text-[#9E3524] transition-colors cursor-pointer"
                          >
                            {product.title}
                          </button>
                        </h3>
                        <span className="font-mono text-sm font-medium text-[#1F1B16] tabular-nums whitespace-nowrap shrink-0">
                          {formatCOP(product.priceCents)} COP
                        </span>
                      </div>

                      <p className="mt-2.5 text-sm text-[#4A4239] leading-relaxed line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#1F1B16]/12 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => openQuickView(product)}
                        className="tactile-press flex-1 inline-flex items-center justify-center bg-[#1F1B16] hover:bg-[#9E3524] text-[#EAE3D4] min-h-[44px] px-4 py-2 text-xs font-medium rounded-[2px] whitespace-nowrap cursor-pointer"
                      >
                        Personalizar pieza
                      </button>
                      <button
                        type="button"
                        onClick={() => addToBag(product, 1, PALETTE_OPTIONS[0])}
                        className={cn(
                          "tactile-press inline-flex items-center justify-center gap-1.5 border min-h-[44px] px-3.5 py-2 font-mono text-xs rounded-[2px] whitespace-nowrap cursor-pointer",
                          isJustAdded
                            ? "border-[#1F7A8C] bg-[#1F7A8C] text-[#FBF8F1]"
                            : "border-[#1F1B16]/24 hover:border-[#1F1B16] text-[#1F1B16]"
                        )}
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Añadido</span>
                          </>
                        ) : inBagQty > 0 ? (
                          <span>En bolsa ({inBagQty})</span>
                        ) : (
                          <span>+ Bolsa</span>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. LENGUAJE DEL HILO Y COLOR — Interactive Ancestral Colombian Pigment Wheel */}
      <section
        id="simbologia"
        className="py-20 sm:py-28 loom-paper-surface border-b border-[#1F1B16]/14"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Pigment Selector */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="font-mono text-xs text-[#9E3524] mb-2">
                  02. Lenguaje del hilo y color
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-normal tracking-[-0.025em] leading-[1.08] text-[#1F1B16] [text-wrap:balance]">
                  En el telar colombiano cada tono guarda una intención
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] text-[#4A4239] leading-relaxed">
                  Los pigmentos de la chaquira calibrada no son adorno: nombran
                  el sol del Valle, el agua del Pacífico y la firmeza de la
                  cordillera. Selecciona un tono para ver cómo cambia la trama.
                </p>
              </div>

              <div className="border-t border-[#1F1B16]/16 divide-y divide-[#1F1B16]/14">
                {BEAD_SYMBOLISM.map((item) => {
                  const selected = activeColor.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveColor(item)}
                      aria-pressed={selected}
                      className={cn(
                        "w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 py-3.5 sm:py-4 px-3 text-left transition-colors duration-150 cursor-pointer min-h-[56px]",
                        selected
                          ? "bg-[#FBF8F1] text-[#1F1B16]"
                          : "bg-transparent text-[#4A4239] hover:bg-[#FBF8F1]/60 hover:text-[#1F1B16]"
                      )}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className="h-4 w-4 rounded-[2px] border border-[#1F1B16]/25 shrink-0"
                          style={{ backgroundColor: item.hex }}
                          aria-hidden="true"
                        />
                        <span className="font-display text-lg font-medium">
                          {item.colorName}
                        </span>
                      </span>
                      <span className="font-mono text-xs text-[#544C41] pl-7 sm:pl-0 sm:whitespace-nowrap shrink-0">
                        {item.territory}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Live Archival Loom Specimen Sheet */}
            <div className="lg:col-span-7">
              <div className="bg-[#FBF8F1] border border-[#1F1B16]/16 p-6 sm:p-10 space-y-7">
                <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-[#1F1B16]/12">
                  <span className="font-mono text-xs text-[#544C41]">
                    Ficha cromática · {activeColor.territory}
                  </span>
                  <span className="font-mono text-xs text-[#544C41]">
                    {activeColor.origin}
                  </span>
                </div>

                <WovenLoomSwatch pigment={activeColor} />

                <div className="space-y-3">
                  <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#1F1B16]">
                    {activeColor.colorName}
                  </h3>
                  <p className="font-display italic text-lg sm:text-xl text-[#3E372E] leading-relaxed">
                    “{activeColor.meaning}”
                  </p>
                </div>

                <div className="pt-5 border-t border-[#1F1B16]/12 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#544C41] max-w-sm leading-relaxed">
                    Tejemos tu pechera, pulsera o aretes combinando hasta cuatro
                    tonos elegidos contigo antes de montar la urdimbre.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCommissionPalette(activeColor.colorName);
                      const el = document.getElementById("encargos");
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="tactile-press inline-flex items-center gap-2 bg-[#1F1B16] hover:bg-[#9E3524] text-[#EAE3D4] px-5 py-3 min-h-[44px] text-xs font-medium rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Tejer en este tono</span>
                    <ArrowUpRight className="arrow-glide-tr h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OFICIO EN SAN ANTONIO, CALI & ENCARGOS ESPECIALES */}
      <section id="oficio" className="py-20 sm:py-28 bg-[#F3EDE1]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
          {/* Editorial Workshop Documentary Header */}
          <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#9E3524] mb-2">
                03. Oficio en la Colina de San Antonio
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.025em] leading-[1.08] text-[#1F1B16] [text-wrap:balance]">
                Hilo encerado, bastidor de madera y tiempo pausado en Cali
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-[15px] text-[#4A4239] leading-relaxed">
                Cada pieza nace sin prisa industrial: tensamos la urdimbre sobre
                madera, calibramos la mostacilla cuenta por cuenta y cerramos
                los remates a mano. Toca cualquier fotografía para ampliar el
                detalle del taller.
              </p>
            </div>
          </div>

          {/* 4-Photo Interactive Documentary Grid with Real Lightbox Action */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <button
              type="button"
              onClick={() => setLightboxIdx(0)}
              aria-label={`Ampliar fotografía: ${WORKSHOP_PHOTOS[0].title}`}
              className="group md:col-span-6 relative overflow-hidden border border-[#1F1B16]/16 bg-[#EAE3D4] aspect-[16/11] md:aspect-auto md:min-h-[400px] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F1B16]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={WORKSHOP_PHOTOS[0].src}
                alt={WORKSHOP_PHOTOS[0].alt}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14110E]/85 via-[#14110E]/20 to-transparent" />
              <span
                aria-hidden="true"
                className="absolute top-4 right-4 h-9 w-9 flex items-center justify-center bg-[#14110E]/65 text-[#F5EFE2] opacity-85 group-hover:opacity-100 transition-opacity"
              >
                <Maximize2 className="h-4 w-4" />
              </span>
              <div className="absolute bottom-5 left-5 right-5 text-[#F5EFE2]">
                <p className="font-mono text-xs text-[#E8DFCE] mb-1">
                  {WORKSHOP_PHOTOS[0].kicker}
                </p>
                <p className="font-display text-xl leading-snug">
                  {WORKSHOP_PHOTOS[0].title}
                </p>
              </div>
            </button>

            <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <button
                type="button"
                onClick={() => setLightboxIdx(1)}
                aria-label={`Ampliar fotografía: ${WORKSHOP_PHOTOS[1].title}`}
                className="group relative overflow-hidden border border-[#1F1B16]/16 bg-[#EAE3D4] aspect-[4/3] sm:aspect-[3/4] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F1B16]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={WORKSHOP_PHOTOS[1].src}
                  alt={WORKSHOP_PHOTOS[1].alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14110E]/85 via-[#14110E]/15 to-transparent" />
                <span
                  aria-hidden="true"
                  className="absolute top-3.5 right-3.5 h-8 w-8 flex items-center justify-center bg-[#14110E]/65 text-[#F5EFE2] opacity-85 group-hover:opacity-100 transition-opacity"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
                <div className="absolute bottom-4 left-4 right-4 text-[#F5EFE2]">
                  <p className="font-display text-base leading-snug">
                    {WORKSHOP_PHOTOS[1].title}
                  </p>
                </div>
              </button>

              <div className="grid grid-cols-1 sm:grid-rows-2 gap-4 sm:gap-5">
                {[WORKSHOP_PHOTOS[2], WORKSHOP_PHOTOS[3]].map((item, offset) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxIdx(offset + 2)}
                    aria-label={`Ampliar fotografía: ${item.title}`}
                    className="group relative overflow-hidden border border-[#1F1B16]/16 bg-[#EAE3D4] aspect-[4/3] sm:aspect-auto text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F1B16]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.src}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#14110E]/82 via-transparent to-transparent" />
                    <span
                      aria-hidden="true"
                      className="absolute top-3 right-3 h-8 w-8 flex items-center justify-center bg-[#14110E]/65 text-[#F5EFE2] opacity-85 group-hover:opacity-100 transition-opacity"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                    <div className="absolute bottom-3 left-3.5 right-3.5 text-[#F5EFE2]">
                      <p className="font-mono text-xs">{item.title}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Adjacent Craft Facts Strip */}
          <div className="mt-10 grid sm:grid-cols-3 gap-8 py-8 border-y border-[#1F1B16]/14">
            <div>
              <p className="font-display text-2xl sm:text-3xl text-[#1F1B16] tabular-nums">
                12 – 30 horas
              </p>
              <p className="mt-1 font-mono text-xs text-[#544C41]">
                De tejido paciente por pechera ceremonial en bastidor de madera
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl text-[#1F1B16] tabular-nums">
                +3.500 cuentas
              </p>
              <p className="mt-1 font-mono text-xs text-[#544C41]">
                Chaquira calibrada checa Preciosa Ornela #10 por pieza grande
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl text-[#1F1B16]">
                Envío nacional
              </p>
              <p className="mt-1 font-mono text-xs text-[#544C41]">
                Entrega el mismo día en Cali y despacho asegurado a toda Colombia
              </p>
            </div>
          </div>

          {/* 04. ENCARGO ESPECIAL EN TELAR — Interactive Commission Composer */}
          <div id="encargos" className="pt-20 sm:pt-24">
            <div className="grid lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 space-y-4">
                <p className="font-mono text-xs text-[#9E3524]">
                  04. Encargos a la medida
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-normal tracking-[-0.025em] leading-[1.08] text-[#1F1B16] [text-wrap:balance]">
                  Diseñemos tu próximo tejido juntos en el telar
                </h2>
                <p className="text-sm sm:text-[15px] text-[#4A4239] leading-relaxed">
                  Para bodas, grados, rituales o regalos con sentido: definimos
                  la paleta, las medidas exactas y te enviamos fotografías del
                  avance fila por fila desde nuestro taller en San Antonio.
                </p>
                <div className="pt-4 space-y-2 font-mono text-xs text-[#544C41]">
                  <p>Atención directa por WhatsApp · +57 324 355 4149</p>
                  <p>Nequi · Daviplata · Bancolombia · Pago contraentrega Cali</p>
                </div>
              </div>

              <div className="lg:col-span-7 bg-[#FBF8F1] border border-[#1F1B16]/16 p-6 sm:p-9 space-y-6">
                {/* Step 1: Piece Type */}
                <div className="space-y-2.5">
                  <span className="block font-mono text-xs text-[#544C41]">
                    Tipo de creación
                  </span>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {COMMISSION_TYPES.map((item) => {
                      const active = commissionType === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setCommissionType(item.id)}
                          aria-pressed={active}
                          className={cn(
                            "tactile-press p-3.5 text-left border cursor-pointer rounded-[2px]",
                            active
                              ? "border-[#1F1B16] bg-[#EAE3D4]/85 text-[#1F1B16]"
                              : "border-[#1F1B16]/16 bg-transparent text-[#4A4239] hover:border-[#1F1B16]/50"
                          )}
                        >
                          <span className="flex items-center justify-between gap-2 text-sm font-medium text-[#1F1B16]">
                            <span>{item.label}</span>
                            {active && (
                              <Check className="h-3.5 w-3.5 text-[#9E3524] shrink-0" />
                            )}
                          </span>
                          <span className="block text-xs text-[#544C41] mt-0.5">
                            {item.detail}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Color, City & Optional Name */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="commission-palette"
                      className="block font-mono text-xs text-[#544C41]"
                    >
                      Paleta de hilo y chaquira
                    </label>
                    <select
                      id="commission-palette"
                      value={commissionPalette}
                      onChange={(e) => setCommissionPalette(e.target.value)}
                      className="w-full min-h-[44px] border border-[#1F1B16]/22 bg-[#F3EDE1]/70 px-3.5 py-2 text-base sm:text-sm text-[#1F1B16] rounded-[2px] focus:outline-2 focus:outline-[#1F1B16]"
                    >
                      {BEAD_SYMBOLISM.map((b) => (
                        <option key={b.id} value={b.colorName}>
                          {b.colorName} ({b.territory})
                        </option>
                      ))}
                      <option value="Combinación personalizada">
                        Combinación personalizada
                      </option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="commission-city"
                      className="block font-mono text-xs text-[#544C41]"
                    >
                      Ciudad de entrega en Colombia
                    </label>
                    <select
                      id="commission-city"
                      value={commissionCity}
                      onChange={(e) => setCommissionCity(e.target.value)}
                      className="w-full min-h-[44px] border border-[#1F1B16]/22 bg-[#F3EDE1]/70 px-3.5 py-2 text-base sm:text-sm text-[#1F1B16] rounded-[2px] focus:outline-2 focus:outline-[#1F1B16]"
                    >
                      <option value="Santiago de Cali (domicilio o taller)">
                        Santiago de Cali (domicilio o taller)
                      </option>
                      <option value="Bogotá D.C.">Bogotá D.C.</option>
                      <option value="Medellín / Antioquia">
                        Medellín / Antioquia
                      </option>
                      <option value="Cartagena / Barranquilla / Costa Caribe">
                        Cartagena / Barranquilla / Costa Caribe
                      </option>
                      <option value="Pereira / Manizales / Armenia">
                        Eje Cafetero
                      </option>
                      <option value="Otra ciudad de Colombia">
                        Otra ciudad de Colombia
                      </option>
                    </select>
                  </div>
                </div>

                {/* Step 3: Name & Custom Note */}
                <div className="grid sm:grid-cols-12 gap-4">
                  <div className="sm:col-span-5 space-y-1.5">
                    <label
                      htmlFor="commission-name"
                      className="block font-mono text-xs text-[#544C41]"
                    >
                      Tu nombre (opcional)
                    </label>
                    <input
                      id="commission-name"
                      type="text"
                      value={commissionName}
                      onChange={(e) => setCommissionName(e.target.value)}
                      placeholder="Ej: Valentina"
                      className="w-full min-h-[44px] border border-[#1F1B16]/22 bg-[#F3EDE1]/70 px-3.5 py-2 text-base sm:text-sm text-[#1F1B16] placeholder:text-[#665E52] rounded-[2px] focus:outline-2 focus:outline-[#1F1B16]"
                    />
                  </div>
                  <div className="sm:col-span-7 space-y-1.5">
                    <label
                      htmlFor="commission-note"
                      className="block font-mono text-xs text-[#544C41]"
                    >
                      Medidas, fecha especial o dedicatoria (opcional)
                    </label>
                    <input
                      id="commission-note"
                      type="text"
                      value={commissionNote}
                      onChange={(e) => setCommissionNote(e.target.value)}
                      placeholder="Ej: Pechera de 42 cm en tonos tierra y turquesa"
                      className="w-full min-h-[44px] border border-[#1F1B16]/22 bg-[#F3EDE1]/70 px-3.5 py-2 text-base sm:text-sm text-[#1F1B16] placeholder:text-[#665E52] rounded-[2px] focus:outline-2 focus:outline-[#1F1B16]"
                    />
                  </div>
                </div>

                {/* Live Transparent Preview of WhatsApp Message */}
                <div className="border border-[#1F1B16]/14 bg-[#F3EDE1]/80 p-4 space-y-2">
                  <p className="font-mono text-xs text-[#544C41]">
                    Vista previa del mensaje para WhatsApp
                  </p>
                  <pre className="whitespace-pre-wrap font-mono text-xs text-[#1F1B16] leading-relaxed">
                    {commissionMessage}
                  </pre>
                </div>

                {/* Action Row */}
                <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleCopyCommission}
                    className="tactile-press inline-flex items-center gap-1.5 border border-[#1F1B16]/24 hover:border-[#1F1B16] text-[#1F1B16] px-4 py-2.5 min-h-[44px] font-mono text-xs rounded-[2px] cursor-pointer"
                  >
                    {copiedQuote ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#1F7A8C]" />
                        <span>Resumen copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copiar resumen</span>
                      </>
                    )}
                  </button>

                  <a
                    href={commissionWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-press inline-flex items-center justify-center gap-2 bg-[#1F1B16] hover:bg-[#9E3524] text-[#EAE3D4] px-6 py-3 min-h-[44px] text-xs font-medium rounded-[2px] whitespace-nowrap"
                  >
                    <span>Enviar encargo por WhatsApp</span>
                    <ArrowUpRight className="arrow-glide-tr h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PERSISTENT COMPACT BAG ACCESS BAR (only visible when 1+ items in bag & no modal open) */}
      {totalBagCount > 0 && !anyOverlayOpen && (
        <aside
          aria-label="Acceso rápido a tu bolsa de taller"
          className="animate-panel-enter fixed bottom-[max(1rem,env(safe-area-inset-bottom))] inset-x-4 sm:inset-x-auto sm:right-6 z-40"
        >
          <button
            type="button"
            onClick={() => setBagOpen(true)}
            className={cn(
              "tactile-press w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-3 bg-[#1F1B16] hover:bg-[#9E3524] text-[#EAE3D4] border border-[#EAE3D4]/18 px-4 py-2.5 min-h-[44px] rounded-[2px] shadow-lg cursor-pointer",
              bagBump && "animate-bag-bump"
            )}
          >
            <span className="inline-flex items-center gap-2.5 min-w-0">
              <ShoppingBag className="h-4 w-4 shrink-0" />
              <span className="font-mono text-xs tabular-nums truncate">
                Bolsa ({totalBagCount}) · {formatCOP(totalBagCents)} COP
              </span>
            </span>
            <span className="font-mono text-xs shrink-0" aria-hidden="true">
              →
            </span>
          </button>
        </aside>
      )}

      {/* WORKSHOP DOCUMENTARY LIGHTBOX MODAL */}
      {activeLightboxPhoto && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Fotografía del taller: ${activeLightboxPhoto.title}`}
          className="animate-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#14110E]/82 backdrop-blur-[2px] p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-panel-enter relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#FBF8F1] border border-[#1F1B16]/24 text-[#1F1B16] shadow-2xl grid md:grid-cols-12"
          >
            <button
              ref={lightboxCloseRef}
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Cerrar visor de fotografía"
              className="absolute top-3.5 right-3.5 z-10 h-11 w-11 flex items-center justify-center bg-[#FBF8F1]/92 border border-[#1F1B16]/20 hover:border-[#1F1B16] text-[#1F1B16] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="md:col-span-7 bg-[#1B1814] flex items-center justify-center overflow-hidden max-h-[44vh] md:max-h-[82vh]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeLightboxPhoto.src}
                alt={activeLightboxPhoto.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3 pt-4 md:pt-6">
                <p className="font-mono text-xs text-[#9E3524]">
                  {activeLightboxPhoto.kicker}
                </p>
                <h3 className="font-display text-2xl font-normal leading-snug text-[#1F1B16]">
                  {activeLightboxPhoto.title}
                </h3>
                <p className="text-sm text-[#4A4239] leading-relaxed">
                  {activeLightboxPhoto.detail}
                </p>
              </div>

              <div className="pt-4 border-t border-[#1F1B16]/14 flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-[#544C41] tabular-nums">
                  0{lightboxIdx + 1} / 0{WORKSHOP_PHOTOS.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx(
                        (lightboxIdx - 1 + WORKSHOP_PHOTOS.length) %
                          WORKSHOP_PHOTOS.length
                      )
                    }
                    aria-label="Fotografía anterior"
                    className="h-11 w-11 flex items-center justify-center border border-[#1F1B16]/22 hover:border-[#1F1B16] text-[#1F1B16] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx + 1) % WORKSHOP_PHOTOS.length)
                    }
                    aria-label="Fotografía siguiente"
                    className="h-11 w-11 flex items-center justify-center border border-[#1F1B16]/22 hover:border-[#1F1B16] text-[#1F1B16] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* QUICK-VIEW & CUSTOMIZATION MODAL */}
      {quickViewProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Personalizar ${quickViewProduct.title}`}
          className="animate-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#14110E]/68 backdrop-blur-[2px] p-4"
          onClick={() => setQuickViewProduct(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-panel-enter relative w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-[#FBF8F1] border border-[#1F1B16]/22 px-6 pt-6 pb-4 sm:p-8 text-[#1F1B16] shadow-2xl"
          >
            <button
              ref={quickViewCloseRef}
              type="button"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Cerrar ventana"
              className="absolute top-3.5 right-3.5 z-10 h-11 w-11 flex items-center justify-center bg-[#FBF8F1]/92 border border-[#1F1B16]/20 hover:border-[#1F1B16] text-[#1F1B16] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid sm:grid-cols-2 gap-5 sm:gap-6 items-start">
              <div className="aspect-[4/3] sm:aspect-square max-h-[210px] sm:max-h-none bg-[#EAE3D4]/80 border border-[#1F1B16]/12 overflow-hidden">
                <CraftImage
                  src={quickViewProduct.photos?.[0]?.url || ""}
                  alt={quickViewProduct.title}
                  isCutout={quickViewProduct.isCutout}
                />
              </div>

              <div className="space-y-4">
                <div>
                  <p className="font-mono text-xs text-[#544C41] mb-1">
                    {quickViewProduct.category} · {quickViewProduct.craftTime}
                  </p>
                  <h3 className="font-display text-2xl font-normal leading-snug text-[#1F1B16]">
                    {quickViewProduct.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-lg font-medium text-[#9E3524] tabular-nums">
                    {formatCOP(quickViewProduct.priceCents)} COP
                  </p>
                </div>

                <p className="text-sm text-[#4A4239] leading-relaxed">
                  {quickViewProduct.description}
                </p>
                <p className="font-mono text-xs text-[#544C41] border-y border-[#1F1B16]/12 py-2.5">
                  {quickViewProduct.material}
                </p>

                {/* Thread Palette Selector */}
                <div className="space-y-1.5">
                  <span className="block font-mono text-xs text-[#544C41]">
                    Paleta de hilo y mostacilla
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {PALETTE_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setModalPalette(opt)}
                        aria-pressed={modalPalette === opt}
                        className={cn(
                          "px-2.5 py-2 min-h-[38px] text-xs border transition-colors cursor-pointer rounded-[2px]",
                          modalPalette === opt
                            ? "border-[#1F1B16] bg-[#1F1B16] text-[#EAE3D4]"
                            : "border-[#1F1B16]/20 text-[#4A4239] hover:border-[#1F1B16]"
                        )}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity & Subtotal */}
                <div className="flex items-center justify-between pt-2">
                  <div className="inline-flex items-center border border-[#1F1B16]/22">
                    <button
                      type="button"
                      onClick={() => setModalQty((q) => Math.max(1, q - 1))}
                      aria-label="Disminuir cantidad"
                      className="h-11 w-11 flex items-center justify-center hover:bg-[#EAE3D4] cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-10 text-center font-mono text-sm tabular-nums">
                      {modalQty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setModalQty((q) => Math.min(10, q + 1))}
                      aria-label="Aumentar cantidad"
                      className="h-11 w-11 flex items-center justify-center hover:bg-[#EAE3D4] cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="text-right">
                    <span className="block font-mono text-xs text-[#544C41]">
                      Subtotal
                    </span>
                    <span className="font-mono text-base font-medium tabular-nums text-[#1F1B16]">
                      {formatCOP(quickViewProduct.priceCents * modalQty)} COP
                    </span>
                  </div>
                </div>

                {/* Optional note */}
                <div>
                  <label
                    htmlFor="modal-note"
                    className="block font-mono text-xs text-[#544C41] mb-1"
                  >
                    Nota o medida (opcional)
                  </label>
                  <input
                    id="modal-note"
                    type="text"
                    value={modalNote}
                    onChange={(e) => setModalNote(e.target.value)}
                    placeholder="Ej: Largo 40 cm o empaque para regalo"
                    className="w-full min-h-[44px] border border-[#1F1B16]/22 bg-[#F3EDE1]/70 px-3 py-2 text-base sm:text-xs text-[#1F1B16] placeholder:text-[#665E52] rounded-[2px] focus:outline-2 focus:outline-[#1F1B16]"
                  />
                </div>
              </div>
            </div>

            {/* Modal Footer — sticky on mobile so checkout CTAs stay reachable */}
            <div className="sticky bottom-0 -mx-6 px-6 mt-5 pt-4 pb-2 bg-[#FBF8F1]/98 border-t border-[#1F1B16]/14 flex flex-col sm:flex-row sm:static sm:mx-0 sm:px-0 sm:mt-6 sm:pt-5 sm:pb-0 items-stretch sm:items-center justify-end gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => {
                  addToBag(quickViewProduct, modalQty, modalPalette);
                  setQuickViewProduct(null);
                  setBagOpen(true);
                }}
                className="inline-flex items-center justify-center gap-2 border border-[#1F1B16] text-[#1F1B16] hover:bg-[#EAE3D4] px-5 py-3 min-h-[44px] font-mono text-xs rounded-[2px] transition-colors cursor-pointer"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Añadir a la bolsa</span>
              </button>

              <a
                href={
                  whatsappLinkFor(meta, {
                    customMessage: `¡Hola ${meta.title}! Quiero encargar ${modalQty}× "${quickViewProduct.title}" (${formatCOP(
                      quickViewProduct.priceCents * modalQty
                    )} COP) en paleta "${modalPalette}".${
                      modalNote.trim() ? ` Nota: ${modalNote.trim()}.` : ""
                    } ¿Confirmamos disponibilidad en Cali o despacho nacional?`,
                  }) || "#"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#1F1B16] hover:bg-[#9E3524] text-[#EAE3D4] px-6 py-3 min-h-[44px] text-xs font-medium rounded-[2px] transition-colors"
              >
                <span>Pedir ahora por WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* SLIDE-OVER SELECTION BAG DRAWER */}
      {bagOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Bolsa de selección del taller"
          className="animate-backdrop-enter fixed inset-0 z-50 flex justify-end bg-[#14110E]/65 backdrop-blur-[2px]"
          onClick={() => setBagOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-drawer-enter w-full max-w-md h-full bg-[#FBF8F1] border-l border-[#1F1B16]/18 p-6 sm:p-8 flex flex-col justify-between text-[#1F1B16]"
          >
            <div className="flex flex-col min-h-0 flex-1">
              <div className="flex items-center justify-between pb-4 border-b border-[#1F1B16]/14">
                <div>
                  <h3 className="font-display text-2xl font-normal">
                    Bolsa de taller
                  </h3>
                  <p className="font-mono text-xs text-[#544C41] tabular-nums">
                    {totalBagCount}{" "}
                    {totalBagCount === 1 ? "pieza elegida" : "piezas elegidas"}
                  </p>
                </div>
                <button
                  ref={bagCloseRef}
                  type="button"
                  onClick={() => setBagOpen(false)}
                  aria-label="Cerrar bolsa"
                  className="h-11 w-11 flex items-center justify-center border border-[#1F1B16]/20 hover:border-[#1F1B16] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {bag.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-12 space-y-3">
                  <p className="font-display text-lg text-[#1F1B16]">
                    Tu bolsa está vacía
                  </p>
                  <p className="text-xs text-[#544C41] max-w-xs leading-relaxed">
                    Añade piezas del catálogo para armar un solo pedido directo
                    por WhatsApp con envío a Cali o toda Colombia.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setBagOpen(false);
                      document
                        .getElementById("coleccion")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="mt-2 border border-[#1F1B16] px-4 py-2.5 min-h-[44px] font-mono text-xs hover:bg-[#1F1B16] hover:text-[#EAE3D4] transition-colors cursor-pointer"
                  >
                    Explorar colección
                  </button>
                </div>
              ) : (
                <div className="mt-5 space-y-4 overflow-y-auto pr-1 flex-1">
                  {bag.map((entry, idx) => (
                    <div
                      key={`${entry.product.id}-${entry.palette}`}
                      className="flex gap-3.5 pb-4 border-b border-[#1F1B16]/12"
                    >
                      <div className="h-16 w-16 bg-[#EAE3D4] border border-[#1F1B16]/12 shrink-0 overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={entry.product.photos?.[0]?.url || ""}
                          alt={entry.product.title}
                          referrerPolicy="no-referrer"
                          className={cn(
                            "h-full w-full",
                            entry.product.isCutout
                              ? "object-contain p-1.5"
                              : "object-cover"
                          )}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-display text-sm font-medium leading-snug text-[#1F1B16]">
                            {entry.product.title}
                          </h4>
                          <button
                            type="button"
                            onClick={() => removeFromBag(idx)}
                            aria-label={`Quitar ${entry.product.title}`}
                            className="text-[#544C41] hover:text-[#9E3524] h-8 w-8 flex items-center justify-center cursor-pointer shrink-0"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className="font-mono text-xs text-[#544C41] truncate mt-0.5">
                          {entry.palette}
                        </p>
                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center border border-[#1F1B16]/22">
                            <button
                              type="button"
                              onClick={() => updateBagQty(idx, -1)}
                              aria-label="Restar uno"
                              className="h-9 w-9 flex items-center justify-center hover:bg-[#EAE3D4] cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-8 text-center font-mono text-xs tabular-nums">
                              {entry.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateBagQty(idx, 1)}
                              aria-label="Sumar uno"
                              className="h-9 w-9 flex items-center justify-center hover:bg-[#EAE3D4] cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="font-mono text-xs font-medium tabular-nums text-[#1F1B16]">
                            {formatCOP(
                              entry.product.priceCents * entry.quantity
                            )}{" "}
                            COP
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {bag.length > 0 && (
              <div className="pt-5 border-t border-[#1F1B16]/14 space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs text-[#544C41]">
                    Total estimado
                  </span>
                  <span className="font-mono text-lg font-medium tabular-nums text-[#1F1B16]">
                    {formatCOP(totalBagCents)} COP
                  </span>
                </div>
                <p className="font-mono text-xs text-[#544C41]">
                  Pagos directos por Nequi, Daviplata o Bancolombia. Envío a
                  toda Colombia.
                </p>
                <a
                  href={bagWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#1F1B16] hover:bg-[#9E3524] text-[#EAE3D4] py-3.5 px-5 min-h-[44px] text-xs font-medium rounded-[2px] transition-colors"
                >
                  <span>Confirmar pedido por WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => persistBag([])}
                  className="w-full text-center font-mono text-xs text-[#544C41] hover:text-[#9E3524] py-2 min-h-[40px] cursor-pointer"
                >
                  Vaciar bolsa
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </TenantShell>
  );
}
