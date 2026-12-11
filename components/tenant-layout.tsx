"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn, normalizeWhatsAppUrl } from "@/lib/utils";

export type TenantMeta = {
  title: string;
  description: string;
  avatarUrl: string | null;
  whatsappPhone: string | null;
  email?: string | null;
  ciudad: string | null;
  subdomain: string;
  customDomain: string | null;
  briefAnswers?: Record<string, any> | null;
};

export type NavItem = {
  label: string;
  href: string;
};

export function getTenantBasePath(meta: TenantMeta): string {
  if (meta.customDomain) return "";
  return `/${meta.subdomain}`;
}

export function getDefaultTenantNav(): NavItem[] {
  return [
    { label: "El Telar", href: "#inicio" },
    { label: "Colección", href: "#coleccion" },
    { label: "Simbología", href: "#simbologia" },
    { label: "Oficio", href: "#oficio" },
  ];
}

export function extractInstagramHandle(raw: unknown): string | null {
  if (typeof raw !== "string" || !raw.trim()) return null;
  const clean = raw
    .replace(/^@/, "")
    .replace(/^https?:\/\/(www\.)?instagram\.com\//, "")
    .replace(/\/.*$/, "")
    .trim();
  return clean && clean.toLowerCase() !== "no" ? clean : null;
}

export function extractTiktokHandle(raw: unknown): string | null {
  if (typeof raw !== "string" || !raw.trim()) return null;
  const clean = raw
    .replace(/^@/, "")
    .replace(/^https?:\/\/(www\.)?tiktok\.com\/@?/, "")
    .replace(/\/.*$/, "")
    .trim();
  return clean && clean.toLowerCase() !== "no" ? clean : null;
}

export function TenantAvatar({
  meta,
  size = "lg",
  className = "",
}: {
  meta: TenantMeta;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizeClasses =
    size === "sm"
      ? "h-9 w-9 text-xs"
      : size === "md"
      ? "h-11 w-11 text-sm"
      : "h-24 w-24 sm:h-28 sm:w-28 text-3xl sm:text-4xl";

  if (meta.avatarUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={meta.avatarUrl}
        alt={meta.title}
        referrerPolicy="no-referrer"
        className={cn(
          sizeClasses,
          "rounded-full object-cover ring-1 ring-[#1F1B16]/15",
          className
        )}
      />
    );
  }
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full bg-[#1F1B16] font-display font-medium text-[#EAE3D4] select-none",
        sizeClasses,
        className
      )}
      aria-hidden
    >
      {meta.title[0]?.toUpperCase() || "O"}
    </div>
  );
}

export function whatsappLinkFor(
  meta: TenantMeta,
  opts: { greeting?: boolean; customMessage?: string } = {}
): string | null {
  if (!meta.whatsappPhone) return null;
  const greeting =
    opts.customMessage ||
    (opts.greeting
      ? `¡Hola ${meta.title}! Vi tu vitrina artesanal de tejidos en hilo y chaquira checa y me gustaría consultar disponibilidad.`
      : undefined);
  return normalizeWhatsAppUrl(meta.whatsappPhone, greeting);
}

/**
 * Editorial three-zone Top Bar following the woven-linen & ink aesthetic.
 * Zone 1: Single-line wordmark | Zone 2: 4 clean nav links with live scroll-spy | Zone 3: 1 primary CTA
 */
export function TenantSiteHeader({
  meta,
  nav,
}: {
  meta: TenantMeta;
  nav?: NavItem[];
  currentPath?: string;
}) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [scrollProgress, setScrollProgress] = React.useState(0);
  const [activeHash, setActiveHash] = React.useState<string>("#inicio");
  const menuTriggerRef = React.useRef<HTMLButtonElement | null>(null);
  const effectiveNav = nav && nav.length > 0 ? nav : getDefaultTenantNav();
  const waUrl = whatsappLinkFor(meta, { greeting: true });

  // Header surface transition & woven scroll-progress thread
  React.useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress(Math.min(1, Math.max(0, y / maxScroll)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section scroll-spy across page sections
  React.useEffect(() => {
    const ids = effectiveNav
      .map((item) => item.href.replace(/^#/, ""))
      .filter(Boolean);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top)
          );
        if (visible[0]?.target?.id) {
          setActiveHash(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-22% 0px -58% 0px", threshold: [0.05, 0.25] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [effectiveNav]);

  // Body scroll lock & Escape handler while mobile navigation drawer is open
  React.useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuTriggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 transition-colors duration-200 border-b",
          scrolled
            ? "bg-[#EAE3D4]/95 border-[#1F1B16]/16 backdrop-blur-md"
            : "loom-paper-surface border-[#1F1B16]/12"
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 sm:gap-8 px-4 sm:px-8 lg:px-14">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#inicio"
            onClick={() => setActiveHash("#inicio")}
            className="font-display text-lg sm:text-xl font-medium tracking-[-0.02em] text-[#1F1B16] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F1B16]"
          >
            Opua Mesa
          </a>

          {/* Zone 2: 4 concise single-line navigation links with active scroll-spy */}
          <nav
            className="hidden md:flex items-center gap-7"
            aria-label="Navegación principal del taller"
          >
            {effectiveNav.map((item) => {
              const isActive = activeHash === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveHash(item.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "link-underline font-mono text-xs transition-colors whitespace-nowrap shrink-0 py-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F1B16]",
                    isActive
                      ? "text-[#1F1B16] font-medium border-b border-[#9E3524]"
                      : "text-[#544C41] hover:text-[#1F1B16]"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action + mobile menu button on small viewports */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href="#encargos"
              className="tactile-press inline-flex items-center justify-center bg-[#1F1B16] hover:bg-[#9E3524] text-[#EAE3D4] font-sans text-xs font-medium px-3.5 sm:px-4 py-2.5 min-h-[40px] rounded-[2px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#1F1B16]"
            >
              Encargar pieza
            </a>

            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú de navegación"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-atelier-nav"
              className="tactile-press md:hidden inline-flex items-center justify-center h-11 w-11 border border-[#1F1B16]/22 text-[#1F1B16] rounded-[2px] hover:border-[#1F1B16] cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
        {/* Hairline terracotta warp-thread reading progress filament */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-[#9E3524]/80 origin-left transition-transform duration-100 ease-out"
          style={{
            transform: `scaleX(${scrollProgress.toFixed(4)})`,
            opacity: scrolled ? 1 : 0,
          }}
        />
      </header>

      {/* Mobile Drawer Navigation with clickable backdrop */}
      {mobileOpen && (
        <div
          className="animate-backdrop-enter fixed inset-0 top-16 z-40 md:hidden bg-[#14110E]/45 backdrop-blur-[2px]"
          onClick={() => setMobileOpen(false)}
        >
          <div
            id="mobile-atelier-nav"
            onClick={(e) => e.stopPropagation()}
            className="animate-panel-enter border-b border-[#1F1B16]/16 bg-[#F3EDE1] px-5 py-5 shadow-xl"
          >
            <nav className="flex flex-col" aria-label="Menú móvil">
              {[...effectiveNav, { label: "Encargos Especiales", href: "#encargos" }].map((item) => {
                const isActive = activeHash === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveHash(item.href);
                      setMobileOpen(false);
                    }}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "flex items-center justify-between py-3.5 px-2 min-h-[48px] font-display text-lg border-b border-[#1F1B16]/12",
                      isActive ? "text-[#9E3524] font-medium" : "text-[#1F1B16]"
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#544C41]">→</span>
                  </a>
                );
              })}
              {waUrl && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="mt-4 inline-flex items-center justify-between py-3 px-4 min-h-[48px] bg-[#1F1B16] text-[#EAE3D4] font-mono text-xs rounded-[2px] hover:bg-[#9E3524] transition-colors"
                >
                  <span>WhatsApp directo del taller</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </a>
              )}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}

/**
 * Architectural Colombian Editorial Footer — woven loam charcoal, hairline rules,
 * localized Cali & nationwide Colombia logistics, zero telemetry clutter.
 */
export function TenantSiteFooter({ meta }: { meta: TenantMeta }) {
  const waUrl = whatsappLinkFor(meta, { greeting: true });
  const igHandle =
    extractInstagramHandle(meta.briefAnswers?.redes?.instagram) ||
    extractInstagramHandle(meta.briefAnswers?.instagram);
  const igUrl = igHandle ? `https://instagram.com/${igHandle}` : null;
  const nav = getDefaultTenantNav();
  const metodosPago =
    Array.isArray(meta.briefAnswers?.metodosPago) &&
    meta.briefAnswers.metodosPago.length > 0
      ? (meta.briefAnswers.metodosPago as string[]).join(" · ")
      : "Nequi · Daviplata · Bancolombia · Efectivo en taller";

  return (
    <footer className="bg-[#1B1814] text-[#EAE3D4] border-t border-[#EAE3D4]/12">
      {/* Subtle woven-bead geometric hairline accent */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full opacity-85"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #9E3524 0 18px, #C88A1E 18px 30px, #1F7A8C 30px 42px, #2D2721 42px 58px)",
        }}
      />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14 pt-16 pb-[max(6rem,calc(env(safe-area-inset-bottom)+5rem))] sm:pb-16">
        <div className="grid gap-12 pb-14 border-b border-[#EAE3D4]/16 md:grid-cols-12">
          {/* Column 1: Atelier Identity & Direct Contact */}
          <div className="md:col-span-5 space-y-5">
            <div>
              <p className="font-mono text-xs text-[#C2B8A6] mb-2">
                Colina de San Antonio · Santiago de Cali, Colombia
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-[#F5EFE2]">
                {meta.title}
              </h2>
            </div>

            <p className="text-sm text-[#CFC6B8] leading-relaxed max-w-md">
              {meta.description}
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 font-mono text-xs">
              {waUrl && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-flex items-center gap-1 min-h-[44px] text-[#F5EFE2] hover:text-[#D89B3C] transition-colors"
                >
                  <span>WhatsApp directo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {igUrl && (
                <a
                  href={igUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-flex items-center gap-1 min-h-[44px] text-[#CFC6B8] hover:text-[#F5EFE2] transition-colors"
                >
                  <span>Instagram @{igHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {meta.email && !meta.email.endsWith(".test") && (
                <a
                  href={`mailto:${meta.email}`}
                  className="link-underline inline-flex items-center min-h-[44px] text-[#CFC6B8] hover:text-[#F5EFE2] transition-colors"
                >
                  {meta.email}
                </a>
              )}
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs text-[#C2B8A6] mb-4">
              Índice del taller
            </h3>
            <ul className="space-y-1 text-sm">
              {[...nav, { label: "Encargos Especiales", href: "#encargos" }].map(
                (item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="link-underline inline-flex items-center min-h-[44px] text-[#E3DACB] hover:text-[#FFFFFF] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Column 3: Colombian Shipping & Payment */}
          <div className="md:col-span-4 space-y-4 text-sm text-[#CFC6B8] leading-relaxed">
            <h3 className="font-mono text-xs text-[#C2B8A6]">
              Envíos y pagos en Colombia
            </h3>
            <p>
              Entregas el mismo día en Santiago de Cali y despachos asegurados a
              Bogotá, Medellín, Cartagena, Barranquilla, Eje Cafetero y todo el
              país mediante Inter Rapidísimo y Servientrega.
            </p>
            <p className="font-mono text-xs text-[#EBE3D4] pt-1">
              {metodosPago}
            </p>
            <div className="pt-4 border-t border-[#EAE3D4]/14 flex items-center justify-between gap-4 font-mono text-xs">
              <span className="text-[#B8AE9D]">Vitrina aliada</span>
              <Link
                href="https://gatocolectivo.com"
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-center gap-1 min-h-[44px] text-[#E6AE54] hover:text-[#F5EFE2] transition-colors"
              >
                <span>El Gato Colectivo · Cali</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Colophon */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-xs text-[#B8AE9D]">
          <p>
            © {new Date().getFullYear()} {meta.title} · Santiago de Cali, Valle
            del Cauca, Colombia.
          </p>
          <p>Telar de madera · Hilo encerado · Chaquira checa calibrada</p>
        </div>
      </div>
    </footer>
  );
}

/**
 * Retained for compatibility if imported by sibling views.
 */
export function FloatingWhatsAppCTA({ meta }: { meta: TenantMeta }) {
  const url = whatsappLinkFor(meta, { greeting: true });
  if (!url) return null;
  return (
    <aside
      aria-label="Contacto por WhatsApp"
      className="fixed bottom-5 right-5 z-40"
    >
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-[#1F1B16] hover:bg-[#9E3524] text-[#EAE3D4] px-4 py-3 text-xs font-mono rounded-[2px] shadow-md transition-colors"
      >
        <span>Escribir al taller</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </a>
    </aside>
  );
}

export function HeroWhatsAppCTA({
  meta,
  className = "",
  label = "Conversar con el taller",
}: {
  meta: TenantMeta;
  className?: string;
  label?: string;
}) {
  const url = whatsappLinkFor(meta, { greeting: true });
  if (!url) return null;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 bg-[#1F1B16] hover:bg-[#9E3524] text-[#EAE3D4] px-6 py-3.5 text-sm font-medium rounded-[2px] transition-colors",
        className
      )}
    >
      <span>{label}</span>
      <ArrowUpRight className="h-4 w-4" />
    </a>
  );
}

export function TenantShell({
  meta,
  nav,
  currentPath = "/",
  hideFloatingWhatsApp = true,
  hideHeader = false,
  hideFooter = false,
  children,
}: {
  meta: TenantMeta;
  nav?: NavItem[];
  currentPath?: string;
  hideFloatingWhatsApp?: boolean;
  hideHeader?: boolean;
  hideFooter?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F3EDE1] text-[#1F1B16] antialiased">
      {!hideHeader && (
        <TenantSiteHeader meta={meta} nav={nav} currentPath={currentPath} />
      )}
      <main id="main" tabIndex={-1} className="flex-1">
        {children}
      </main>
      {!hideFooter && <TenantSiteFooter meta={meta} />}
      {!hideFloatingWhatsApp && <FloatingWhatsAppCTA meta={meta} />}
    </div>
  );
}
