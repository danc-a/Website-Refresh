export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  typology: string;
  title: string;
  location: string;
  ctaLabel: string;
  ctaHref: string;
  /** CSS object-position (50% 50% for exact 1:1 pre-formatted 16:9 uploads) */
  objectPosition: string;
  /** Shifts photo down over white canvas (0% for pre-formatted uploads) */
  offsetTop: string;
  /** Height of subtle top white gradient blending the nav & JZW logo into the photo */
  gradientHeight: string;
  /** Percentage of gradient height that stays solid white before feathering smoothly */
  gradientSolidStop: string;
  /** Top opacity of gradient (0–1) */
  gradientTopOpacity: number;
}

/**
 * Homepage Hero Carousel (9 slides):
 * - Slides 1–8 use Dan's exact pre-formatted 16:9 exports from "Homepage Hero Photos/"
 *   (proportionally scaled from 10667×6000 → 2560×1440 QHD web JPEGs with ZERO cropping
 *   or offset shifting — rendered 1:1 at top: 0 / center).
 * - Slide 9 keeps the existing Industrial Flex framing Dan approved.
 */
export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    image: '/images/hero/custom-01.jpg',
    alt: 'Virgilia Terrace cantilevered steel canopy and glowing amber entrance at dusk',
    typology: 'Commercial / Office',
    title: 'Virgilia Terrace',
    location: 'Utah',
    ctaLabel: 'Learn More',
    ctaHref: '/firm',
    objectPosition: '50% 50%',
    offsetTop: '0%',
    gradientHeight: '40%',
    gradientSolidStop: '22%',
    gradientTopOpacity: 1,
  },
  {
    id: 'slide-2',
    image: '/images/hero/custom-02.jpg',
    alt: 'Modern stone and timber custom home at twilight with expansive windows and patio',
    typology: 'Custom Residential',
    title: 'Promontory Residence',
    location: 'Park City, UT',
    ctaLabel: 'Learn More',
    ctaHref: '/firm',
    objectPosition: '50% 50%',
    offsetTop: '0%',
    gradientHeight: '28%',
    gradientSolidStop: '14%',
    gradientTopOpacity: 0.88,
  },
  {
    id: 'slide-3',
    image: '/images/hero/custom-03.jpg',
    alt: 'Bright modern Crumbl Cookies retail interior with warm wood counter',
    typology: 'National Retail Rollout',
    title: 'Crumbl Cookies',
    location: 'Nationwide Locations',
    ctaLabel: 'Learn More',
    ctaHref: '/firm',
    objectPosition: '50% 50%',
    offsetTop: '0%',
    gradientHeight: '46%',
    gradientSolidStop: '22%',
    gradientTopOpacity: 1,
  },
  {
    id: 'slide-4',
    image: '/images/hero/custom-04.jpg',
    alt: 'Multi-story mixed-use multifamily development facade with stone and balconies',
    typology: 'Multifamily & Mixed-Use',
    title: 'The Vine',
    location: 'Utah',
    ctaLabel: 'Learn More',
    ctaHref: '/firm',
    objectPosition: '50% 50%',
    offsetTop: '0%',
    gradientHeight: '38%',
    gradientSolidStop: '20%',
    gradientTopOpacity: 1,
  },
  {
    id: 'slide-5',
    image: '/images/hero/custom-05.jpg',
    alt: 'Clean daylight-filled dental treatment room with modern millwork and wood flooring',
    typology: 'Medical / Dental',
    title: 'Thorup Dental',
    location: 'Utah',
    ctaLabel: 'Learn More',
    ctaHref: '/firm',
    objectPosition: '50% 50%',
    offsetTop: '0%',
    gradientHeight: '38%',
    gradientSolidStop: '20%',
    gradientTopOpacity: 1,
  },
  {
    id: 'slide-6',
    image: '/images/hero/custom-06.jpg',
    alt: 'Luxury mountain residence interior kitchen and dining area overlooking snowy slopes',
    typology: 'Hospitality & Interiors',
    title: 'Mountain Residence Interior',
    location: 'Park City, UT',
    ctaLabel: 'Learn More',
    ctaHref: '/firm',
    objectPosition: '50% 50%',
    offsetTop: '0%',
    gradientHeight: '38%',
    gradientSolidStop: '20%',
    gradientTopOpacity: 1,
  },
  {
    id: 'slide-7',
    image: '/images/hero/custom-07.jpg',
    alt: 'Two-story sunlit corporate atrium at Alpine Credit Union with glass balcony and skylight',
    typology: 'Professional Office',
    title: 'Alpine Credit Union',
    location: 'Utah',
    ctaLabel: 'Learn More',
    ctaHref: '/firm',
    objectPosition: '50% 50%',
    offsetTop: '0%',
    gradientHeight: '44%',
    gradientSolidStop: '22%',
    gradientTopOpacity: 1,
  },
  {
    id: 'slide-8',
    image: '/images/hero/custom-08.jpg',
    alt: 'Deseret Book flagship retail interior with white brick wall and timber ceiling slats',
    typology: 'Retail Architecture',
    title: 'Deseret Book Flagship',
    location: 'Salt Lake City, UT',
    ctaLabel: 'Learn More',
    ctaHref: '/firm',
    objectPosition: '50% 50%',
    offsetTop: '0%',
    gradientHeight: '46%',
    gradientSolidStop: '22%',
    gradientTopOpacity: 1,
  },
  {
    id: 'slide-9',
    image: '/images/hero/slide-07-industrial-flex.jpg',
    alt: 'Contemporary industrial flex building framed by Utah mountain peaks',
    typology: 'Industrial & Aviation',
    title: 'Mountain West Flex Industrial',
    location: 'Utah',
    ctaLabel: 'Learn More',
    ctaHref: '/firm',
    // Kept untouched as requested — Dan approved this framing
    objectPosition: '50% 25%',
    offsetTop: '11%',
    gradientHeight: '44%',
    gradientSolidStop: '34%',
    gradientTopOpacity: 1,
  },
];
