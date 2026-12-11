import type { TenantMeta } from "@/components/tenant-layout";
import type { ProductItem } from "@/components/client-interactions";

export type CraftProductItem = ProductItem & {
  craftTime: string;
  material: string;
  regionTag: string;
  isCutout?: boolean;
};

export const BRAND_META: TenantMeta = {
  title: "Opua Mesa Artesanías",
  description:
    "Taller de tejidos en telar de madera, hilos encerados y chaquira calibrada checa en la Colina de San Antonio, Santiago de Cali.",
  avatarUrl: "/media/vendors/opuamesa/hero-cuentas-cutout.webp",
  whatsappPhone: "+573243554149",
  email: "opuamesa@gatocolectivo.com",
  ciudad: "San Antonio, Cali",
  subdomain: "opuamesa",
  customDomain: "opuamesa.local",
  briefAnswers: {
    creador: "Opua Mesa",
    redes: {
      instagram: "@opuamesa",
    },
    metodosPago: ["Nequi", "Daviplata", "Bancolombia", "Efectivo en San Antonio"],
  },
};

export const BRAND_PRODUCTS: CraftProductItem[] = [
  {
    id: "opuamesa-1",
    title: "Collar Pechera Ceremonial",
    priceCents: 7500000,
    slug: "collar-pechera-ceremonial-chaquira-checa",
    description:
      "Más de 3.500 cuentas calibradas checas Preciosa #10 tejidas fila a fila en telar de madera con rombos solares y broche tejido.",
    category: "Collares",
    craftTime: "24 horas de telar",
    material: "Chaquira checa #10 · Hilo nylon encerado",
    regionTag: "San Antonio, Cali",
    isCutout: true,
    photos: [{ url: "/media/vendors/opuamesa/hero-collar-cutout.webp" }],
  },
  {
    id: "opuamesa-2",
    title: "Aretes Cascada de Flecos",
    priceCents: 3500000,
    slug: "aretes-cascada-de-flecos-chaquira-checa",
    description:
      "Flecos en caída libre con degradado de terracota, maíz y obsidiana. Ultraligeros (5 g por par) sobre gancho de acero hipoalergénico.",
    category: "Aretes",
    craftTime: "8 horas a mano",
    material: "Mostacilla calibrada · Acero inoxidable",
    regionTag: "Inspiración Pacífico",
    isCutout: true,
    photos: [{ url: "/media/vendors/opuamesa/hero-aretes-cutout.webp" }],
  },
  {
    id: "opuamesa-3",
    title: "Pulsera Chumbe de Protección",
    priceCents: 2500000,
    slug: "pulsera-chumbe-de-proteccion-geometrica",
    description:
      "Tejido compacto en bastidor tradicional inspirado en los chumbes andinos, con cierre corredizo en macramé y borlas de algodón negro.",
    category: "Pulseras",
    craftTime: "6 horas de urdimbre",
    material: "Chaquira calibrada · Hilo de algodón encerado",
    regionTag: "Cordillera Occidental",
    isCutout: true,
    photos: [{ url: "/media/vendors/opuamesa/hero-pulsera-cutout.webp" }],
  },
  {
    id: "opuamesa-4",
    title: "Amuleto Rombo del Valle",
    priceCents: 4200000,
    slug: "amuleto-rombo-del-valle-peyote",
    description:
      "Dije geométrico en puntada peyote con paleta de turquesa de río, barro cocido y oro solar. Incluye cordón graduable en hilo encerado.",
    category: "Collares",
    craftTime: "10 horas de aguja",
    material: "Vidrio checo mate y brillante · Cordón trenzado",
    regionTag: "Valle del Cauca",
    isCutout: true,
    photos: [{ url: "/media/vendors/opuamesa/hero-cuentas-cutout.webp" }],
  },
  {
    id: "opuamesa-5",
    title: "Gargantilla Raíces Policromadas",
    priceCents: 9200000,
    slug: "gargantilla-raices-policromadas-ceremonial",
    description:
      "Composición en capas con hileras de mostacilla policromada, remates en nácar natural e hilo de algodón crudo de alta resistencia.",
    category: "Collares",
    craftTime: "30 horas de taller",
    material: "Mostacilla checa · Nácar natural · Algodón",
    regionTag: "Edición de Taller",
    isCutout: false,
    photos: [{ url: "/media/vendors/opuamesa/pexels-30139741.webp" }],
  },
  {
    id: "opuamesa-6",
    title: "Faja & Manilla Telar Andino",
    priceCents: 4800000,
    slug: "faja-manilla-telar-andino-hilo",
    description:
      "Urdimbre tensada a mano con hilos de algodón teñidos en tonos tierra, carmesí y selva. Ideal para usar sola o en conjunto ceremonial.",
    category: "Pulseras",
    craftTime: "12 horas en bastidor",
    material: "Hilo de algodón mercerizado · Remate trenzado",
    regionTag: "Herencia Andina",
    isCutout: false,
    photos: [{ url: "/media/vendors/opuamesa/pexels-4422245.webp" }],
  },
];
