'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Gem,
  Palette,
  Sparkles,
  Clock,
  MapPin,
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn, formatCOP } from '@/lib/utils';
import {
  TenantShell,
  whatsappLinkFor,
  type TenantMeta,
} from './tenant-layout';
import { FloatingFoodHero } from '@/components/ui/hero-section-7';
import { type ProductItem, OpuaMesaLivingGallery } from './client-interactions';

interface OpuaMesaBespokeHomeProps {
  meta: TenantMeta;
  products?: ProductItem[];
}

const BEAD_SYMBOLISM = [
  {
    colorName: 'Amarillo Dorado',
    meaning: 'Energía solar, abundancia y luz de los ancestros.',
    dotClass: 'bg-amber-400 shadow-amber-400/40',
    origin: 'Chaquira Checa #10 Preciosa',
  },
  {
    colorName: 'Azul Púrpura Profundo',
    meaning: 'Aguas del Río Cali, serenidad y visión espiritual.',
    dotClass: 'bg-indigo-600 shadow-indigo-600/40',
    origin: 'Chaquira Checa #10 Opaca',
  },
  {
    colorName: 'Rojo Carmesí',
    meaning: 'Fuerza vital, fuego interior y protección contra energías densas.',
    dotClass: 'bg-rose-600 shadow-rose-600/40',
    origin: 'Chaquira Checa Calibrada Brillante',
  },
  {
    colorName: 'Blanco Nieve',
    meaning: 'Claridad mental, pureza de pensamiento y armonía con el entorno.',
    dotClass: 'bg-stone-100 border border-stone-300 shadow-stone-200/50',
    origin: 'Chaquira Checa Porcelana',
  },
  {
    colorName: 'Negro Azabache',
    meaning: 'Tierra nutricia, firmeza en el camino y raíces ancestrales.',
    dotClass: 'bg-stone-950 shadow-stone-900/50',
    origin: 'Chaquira Checa Mate Alta Precisión',
  },
];

export function OpuaMesaBespokeHome({ meta, products = [] }: OpuaMesaBespokeHomeProps) {
  const [activeColor, setActiveColor] = useState(BEAD_SYMBOLISM[0]);
  const basePath = meta.customDomain ? '' : `/${meta.subdomain}`;

  const heroImages = [
    {
      src: '/media/vendors/opuamesa/collar-etnico.webp',
      alt: 'Collar ceremonial pechera en chaquira checa calibrada',
      className: 'w-48 sm:w-60 md:w-72 lg:w-80 top-6 left-2 sm:left-8 md:top-12 md:left-14 drop-shadow-xl animate-float',
    },
    {
      src: '/media/vendors/opuamesa/aretes-flecos.webp',
      alt: 'Aretes largos en cascada de flecos tejidos',
      className: 'w-32 sm:w-40 md:w-52 top-8 right-3 sm:right-8 md:top-14 md:right-14 drop-shadow-xl animate-float',
    },
    {
      src: '/media/vendors/opuamesa/pulsera-geometrica.webp',
      alt: 'Pulsera geométrica tejida en telar tradicional',
      className: 'w-36 sm:w-44 md:w-56 bottom-6 right-4 sm:right-10 md:bottom-10 md:right-16 drop-shadow-xl animate-float',
    },
    {
      src: '/media/vendors/opuamesa/hero-aretes-cutout.webp',
      alt: 'Detalle de flecos artesanales tejidos a mano',
      className: 'w-24 sm:w-32 bottom-8 left-4 sm:left-12 md:bottom-14 md:left-20 drop-shadow-lg animate-float',
    },
  ];

  const heroWaUrl = whatsappLinkFor(meta, {
    customMessage: '¡Hola Opua Mesa! Vi tu vitrina de joyería ancestral en chaquira checa y me gustaría consultar disponibilidad de piezas ceremoniales.',
  });

  return (
    <TenantShell meta={meta} currentPath={basePath || '/'}>
      {/* 1. FLOATING BEADWORK HERO */}
      <div className="relative border-b border-stone-200/90 bg-white">
        <FloatingFoodHero
          eyebrow="San Antonio, Cali · Telar Ancestral & Joyería Étnica"
          title="El tejido sagrado de la chaquira checa."
          description="Cada collar ceremonial, pulsera y arete de flecos nace en nuestro telar de madera en la Colina de San Antonio. Entre 12 y 30 horas de tejido paciente con más de 3.000 cuentas calibradas cuenta por cuenta."
          images={heroImages}
          swirlClassName="text-amber-100/70"
          actions={
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Button
                asChild
                className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-full min-h-[44px] px-6 text-xs font-bold gap-2 shadow-sm"
              >
                <a href={heroWaUrl || '#'} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  <span>Consultar por WhatsApp</span>
                </a>
              </Button>
              <Button asChild variant="outline" className="rounded-full min-h-[44px] px-6 text-xs font-semibold">
                <Link href="#galeria">Ver proceso de telar</Link>
              </Button>
            </div>
          }
          className="pt-16 pb-20 sm:pt-24 sm:pb-28"
        />
      </div>

      {/* 2. LIVING GALLERY — 5 Pexels Artisan Photos */}
      <section id="galeria" className="py-16 sm:py-24 bg-stone-50/60 border-b border-stone-200/80">
        <div className="container max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-mono tracking-widest uppercase text-amber-800 font-semibold block mb-1">
              Oficio en la Colina
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-stone-950">
              Manos artesanas en San Antonio
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
              Registros visuales de nuestro taller: hilo tensado a la cera, selección milimétrica de chaquira Preciosa Ornela y horas de concentración frente a la brisa de los cerros caleños.
            </p>
          </div>

          <OpuaMesaLivingGallery meta={meta} basePath={basePath} />
        </div>
      </section>

      {/* 3. SYMBOLISM & COLOR ENERGY WHEEL */}
      <section className="py-16 sm:py-20 bg-white border-b border-stone-200/80">
        <div className="container max-w-5xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-mono tracking-widest uppercase text-amber-800 font-semibold block">
                Lenguaje Ancestral
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-stone-950">
                El significado de cada tono
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                En la tradición del telar, los colores no son decorativos: son peticiones de equilibrio, salud y arraigo. Selecciona un color para conocer su mensaje.
              </p>

              <div className="flex flex-col gap-2.5 pt-2">
                {BEAD_SYMBOLISM.map((item) => {
                  const isSelected = activeColor.colorName === item.colorName;
                  return (
                    <button
                      key={item.colorName}
                      onClick={() => setActiveColor(item)}
                      className={cn(
                        'flex items-center justify-between p-3.5 rounded-2xl border text-left transition-all min-h-[48px]',
                        isSelected
                          ? 'border-amber-600 bg-amber-500/10 text-stone-950 shadow-2xs font-semibold'
                          : 'border-stone-200 bg-white hover:border-amber-400 text-stone-700'
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <span className={cn('h-4 w-4 rounded-full shadow-xs shrink-0', item.dotClass)} />
                        <span className="text-sm">{item.colorName}</span>
                      </div>
                      <span className="text-[11px] font-mono text-stone-400">#10 Calibrada</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl p-8 sm:p-10 bg-stone-50 border border-stone-200/90 shadow-sm relative overflow-hidden">
                <div className="flex items-center justify-between pb-4 border-b border-stone-200 mb-6">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-800">
                    Simbología del Telar
                  </span>
                  <span className="text-xs bg-amber-100 text-amber-900 font-semibold px-3 py-1 rounded-full">
                    {activeColor.origin}
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <span className={cn('h-6 w-6 rounded-full shadow-sm', activeColor.dotClass)} />
                  <h3 className="font-display text-2xl font-bold text-stone-950">
                    {activeColor.colorName}
                  </h3>
                </div>

                <p className="text-base text-stone-700 leading-relaxed mb-6 font-display italic">
                  “{activeColor.meaning}”
                </p>

                <p className="text-xs text-stone-500 leading-relaxed mb-6 border-t border-stone-200/70 pt-4">
                  Tejemos pedidos personalizados donde tú eliges la paleta de colores para que el amuleto resuene con tu momento vital o el de la persona a quien vas a regalar.
                </p>

                <Button
                  asChild
                  className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl min-h-[44px] px-6 text-xs font-bold gap-2"
                >
                  <a
                    href={
                      whatsappLinkFor(meta, {
                        customMessage: `¡Hola Opua Mesa! Quisiera cotizar una pieza en telar con tonalidades de ${activeColor.colorName}.`,
                      }) || '#'
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Encargar en esta paleta de color</span>
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRODUCT SHOWCASE */}
      <section id="catalogo" className="py-16 sm:py-24 bg-stone-50/50 border-b border-stone-200/80">
        <div className="container max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-mono tracking-widest uppercase text-amber-800 font-semibold block mb-1">
                Catálogo del Taller
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-stone-950">
                Piezas Ceremoniales & Diarias
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">
                Cada joya es única. Las medidas y flecos se calibran a mano para una caída ergonómica perfecta.
              </p>
            </div>
            <Link
              href={`${basePath}/catalogo`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 hover:text-amber-900 transition-colors"
            >
              <span>Ver catálogo completo</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.slice(0, 6).map((prod) => {
              const photo = prod.photos?.[0]?.url || meta.avatarUrl || '/media/vendors/opuamesa/collar-etnico.webp';
              const prodWaUrl = whatsappLinkFor(meta, {
                customMessage: `¡Hola Opua Mesa! Me interesa encargar la pieza "${prod.title}" que vi en tu vitrina de El Gato Colectivo.`,
              });

              return (
                <div
                  key={prod.id}
                  className="rounded-3xl border border-stone-200/90 bg-white overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="relative aspect-square overflow-hidden bg-stone-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo}
                      alt={prod.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-md text-white text-[11px] font-mono px-2.5 py-1 rounded-full">
                      Chaquira Checa Calibrada
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-2 mb-1.5">
                        <h3 className="font-display font-bold text-base text-stone-950">
                          {prod.title}
                        </h3>
                        <span className="font-mono font-bold text-sm text-amber-800 shrink-0">
                          {formatCOP(prod.priceCents)}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                        {prod.description || 'Joyería étnica de alta durabilidad con herrajes inoxidables e hilo encerado.'}
                      </p>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-stone-100">
                      <Button
                        asChild
                        size="sm"
                        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold min-h-[40px] gap-1.5"
                      >
                        <a href={prodWaUrl || '#'} target="_blank" rel="noopener noreferrer">
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>Pedir por WhatsApp</span>
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. SAN ANTONIO ATELIER FOOTPRINT */}
      <section className="py-16 sm:py-20 bg-stone-900 text-stone-100">
        <div className="container max-w-4xl px-4 sm:px-6 text-center">
          <div className="h-12 w-12 rounded-2xl bg-amber-500/20 text-amber-300 flex items-center justify-center mx-auto mb-4">
            <Clock className="h-6 w-6" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Encargos Especiales & Bodas Ancestrales
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-stone-300 max-w-xl mx-auto leading-relaxed">
            ¿Buscas una pechera conmemorativa para una boda, grado o celebración especial? Diseñamos la geometría contigo por videollamada o WhatsApp y te mostramos el avance fila por fila en el telar.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              className="bg-amber-600 hover:bg-amber-500 text-white rounded-full min-h-[44px] px-6 text-xs font-bold gap-2"
            >
              <a
                href={
                  whatsappLinkFor(meta, {
                    customMessage: '¡Hola Opua Mesa! Me gustaría encargar una pechera o set personalizado para una ocasión especial.',
                  }) || '#'
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Iniciar encargo especial en telar</span>
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-stone-700 bg-stone-800 text-stone-200 hover:bg-stone-700 rounded-full min-h-[44px] px-6 text-xs"
            >
              <Link href={`${basePath}/contacto`}>Cómo llegar al taller</Link>
            </Button>
          </div>
        </div>
      </section>
    </TenantShell>
  );
}
