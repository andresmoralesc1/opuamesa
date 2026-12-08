import type { TenantMeta } from "@/components/tenant-layout";
import type { ProductItem } from "@/components/client-interactions";

export const BRAND_META: TenantMeta = {
  "title": "Opua Mesa Artesanías",
  "description": "Chaquira calibrada checa sobre telar tradicional y joyería ancestral",
  "avatarUrl": "/media/vendors/opuamesa/avatar.webp",
  "whatsappPhone": "+573243554149",
  "email": "opuamesa@gatocolectivo.com",
  "ciudad": "San Antonio, Cali",
  "subdomain": "opuamesa",
  "customDomain": "opuamesa.local",
  "briefAnswers": {
    "instagram": "@opuamesa"
  }
};

export const BRAND_PRODUCTS: ProductItem[] = [
  {
    "id": "opuamesa-1",
    "title": "Collar Ceremonial Étnico Tejido a Mano en Chaquira Checa",
    "priceCents": 7500000,
    "slug": "collar-ceremonial-etnico-tejido-a-mano-en-chaquira-checa",
    "description": "Collar Ceremonial Étnico Tejido a Mano en Chaquira Checa — $75.000 COP",
    "category": "Collares Ceremoniales & Chaquira Checa",
    "photos": [
      {
        "url": "/media/vendors/opuamesa/aretes-flecos.webp"
      }
    ]
  },
  {
    "id": "opuamesa-2",
    "title": "Aretes en Cascada de Flecos en Chaquira Checa Calibrada",
    "priceCents": 3500000,
    "slug": "aretes-en-cascada-de-flecos-en-chaquira-checa-calibrada",
    "description": "Aretes en Cascada de Flecos en Chaquira Checa Calibrada — $35.000 COP",
    "category": "Collares Ceremoniales & Chaquira Checa",
    "photos": [
      {
        "url": "/media/vendors/opuamesa/collar-etnico.webp"
      }
    ]
  },
  {
    "id": "opuamesa-3",
    "title": "Pulsera de Protección Geométrica en Chaquira Checa",
    "priceCents": 2500000,
    "slug": "pulsera-de-proteccion-geometrica-en-chaquira-checa",
    "description": "Pulsera de Protección Geométrica en Chaquira Checa — $25.000 COP",
    "category": "Collares Ceremoniales & Chaquira Checa",
    "photos": [
      {
        "url": "/media/vendors/opuamesa/hero-aretes-cutout.webp"
      }
    ]
  }
];
