import * as React from 'react';
import { cn } from '@/lib/utils';

/**
 * @typedef FloatingImageProps
 * @property {string} src - The source URL for the image.
 * @property {string} alt - The alt text for the image for accessibility.
 * @property {string} className - Tailwind CSS classes for positioning, sizing, and animation.
 */
export interface FloatingImageProps {
  src: string;
  alt: string;
  className: string;
}

/**
 * @typedef FloatingFoodHeroProps
 * @property {string} title - The main heading text.
 * @property {string} description - The paragraph text below the heading.
 * @property {FloatingImageProps[]} images - An array of image objects to be displayed.
 * @property {string} [eyebrow] - Optional uppercase kicker shown above the title.
 * @property {React.ReactNode} [actions] - Optional CTAs / metadata rendered below description.
 * @property {string} [swirlClassName] - Optional color override for the ambient swirl strokes.
 * @property {string} [className] - Optional additional classes for the section container.
 */
export interface FloatingFoodHeroProps {
  title: string;
  description: string;
  images: FloatingImageProps[];
  eyebrow?: string;
  actions?: React.ReactNode;
  swirlClassName?: string;
  className?: string;
}

/**
 * Decorative SVG background swirl lines framing the floating composition.
 */
const Swirls = ({ swirlClassName }: { swirlClassName?: string }) => (
  <>
    <svg
      className={cn(
        'absolute top-0 left-0 -translate-x-1/3 -translate-y-1/3 text-pink-100 dark:text-pink-900/20 pointer-events-none',
        swirlClassName
      )}
      width="600"
      height="600"
      viewBox="0 0 600 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M515.266 181.33C377.943 51.564 128.537 136.256 50.8123 293.565C-26.9127 450.874 125.728 600 125.728 600"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
    <svg
      className={cn(
        'absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 text-pink-100 dark:text-pink-900/20 pointer-events-none',
        swirlClassName
      )}
      width="700"
      height="700"
      viewBox="0 0 700 700"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M26.8838 528.274C193.934 689.816 480.051 637.218 594.397 451.983C708.742 266.748 543.953 2.22235 543.953 2.22235"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  </>
);

/**
 * Responsive floating artisanal hero section with ambient swirls and gently levitating cutouts.
 */
export function FloatingFoodHero({
  title,
  description,
  images,
  eyebrow,
  actions,
  swirlClassName,
  className,
}: FloatingFoodHeroProps) {
  return (
    <section
      className={cn(
        'relative w-full min-h-[76vh] lg:min-h-[86vh] flex items-center justify-center overflow-hidden bg-background pt-40 pb-36 sm:py-24 md:py-32',
        className
      )}
    >
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Swirls swirlClassName={swirlClassName} />
      </div>

      {/* Render floating cutout images */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {images.map((image, index) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={`${image.src}-${index}`}
            src={image.src}
            alt={image.alt}
            loading="eager"
            className={cn('absolute object-contain select-none drop-shadow-md', image.className)}
            style={{ animationDelay: `${index * 300}ms` }}
          />
        ))}
      </div>

      {/* Centered Editorial Copy */}
      <div className="relative z-20 container mx-auto px-5 text-center max-w-[340px] sm:max-w-2xl">
        {eyebrow && (
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-amber-800 dark:text-amber-400 leading-relaxed">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50 sm:text-5xl md:text-6xl leading-[1.08] text-balance">
          {title}
        </h1>
        <p className="mt-5 text-base sm:text-lg leading-relaxed text-stone-700 dark:text-stone-300 text-pretty max-w-xl mx-auto">
          {description}
        </p>
        {actions && <div className="mt-8 flex flex-col items-center gap-4">{actions}</div>}
      </div>
    </section>
  );
}
