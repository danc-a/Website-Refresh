export interface TypologyCard {
  key: string;
  label: string;
  subtitle: string;
  image: string;
  count: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  categoryLabel: string;
  location: string;
  scale?: string;
  image: string;
  summary: string;
}

/**
 * Core 4 Typology Feature Cards mirroring DAN'S CUT Slide 16.
 */
export const SIGNATURE_TYPOLOGIES: TypologyCard[] = [
  {
    key: 'multifamily',
    label: 'Multifamily',
    subtitle: 'Mixed-use, LIHTC & transit-oriented communities',
    image: '/images/portfolio/the-whitney.jpg',
    count: 'View Projects',
  },
  {
    key: 'hospitality',
    label: 'Hospitality',
    subtitle: 'Alpine resorts, boutique hotels & desert retreats',
    image: '/images/portfolio/st-regis-deer-valley.jpg',
    count: 'View Projects',
  },
  {
    key: 'medical',
    label: 'Medical / Dental',
    subtitle: 'Patient-first clinical environments & wellness spaces',
    image: '/images/portfolio/dr-hale-dental.jpg',
    count: 'View Projects',
  },
  {
    key: 'residential',
    label: 'Residential',
    subtitle: 'Custom mountain estates & site-responsive homes',
    image: '/images/portfolio/promontory-residence.jpg',
    count: 'View Projects',
  },
];

export const FILTER_TABS = [
  { key: 'all', label: 'All Work' },
  { key: 'multifamily', label: 'Multifamily' },
  { key: 'hospitality', label: 'Hospitality' },
  { key: 'medical', label: 'Medical / Dental' },
  { key: 'residential', label: 'Residential' },
  { key: 'commercial', label: 'Retail & Office' },
  { key: 'industrial', label: 'Industrial' },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'st-regis-deer-valley',
    title: 'St. Regis Deer Valley — Phase II',
    category: 'hospitality',
    categoryLabel: 'Hospitality',
    location: 'Park City, UT',
    scale: 'Luxury Resort',
    image: '/images/portfolio/st-regis-deer-valley.jpg',
    summary:
      'Serving as prime architect for the St. Regis Deer Valley, JZW delivered mountain-modern additions integrated seamlessly with the resort’s iconic funicular and alpine setting.',
  },
  {
    id: 'the-whitney',
    title: 'The Whitney',
    category: 'multifamily',
    categoryLabel: 'Multifamily',
    location: 'Salt Lake City, UT',
    scale: 'Mixed-Use Residential',
    image: '/images/portfolio/the-whitney.jpg',
    summary:
      'A crisp contemporary multifamily building combining dark brick, warm wood-tone siding, and sheltered ground-level entries designed for vibrant urban living.',
  },
  {
    id: 'johnson-residence',
    title: 'Johnson Residence',
    category: 'residential',
    categoryLabel: 'Residential',
    location: 'North Salt Lake, UT',
    scale: '15,360 SF Total',
    image: '/images/portfolio/johnson-backyard.jpg',
    summary:
      'A Cotswold English style home on the steep foothills of North Salt Lake featuring 8,000 SF of living space, terraced retaining walls, a 20×40 pool, walkout basement, sports court, and sub-basement golf simulator lounge.',
  },
  {
    id: 'sentierre-resort',
    title: 'Sentierre — Padre Canyon',
    category: 'hospitality',
    categoryLabel: 'Hospitality',
    location: 'Ivins, UT',
    scale: 'Desert Resort',
    image: '/images/portfolio/sentierre-resort.jpg',
    summary:
      'Set against southern Utah’s red rock landscape, Sentierre blends crisp architectural massing, native stone, and cantilevered shading with private plunge pools and canyon views.',
  },
  {
    id: 'dr-hale-dental',
    title: 'Dr. Hale Dental',
    category: 'medical',
    categoryLabel: 'Medical / Dental',
    location: 'Utah',
    scale: 'Clinical Office',
    image: '/images/portfolio/dr-hale-dental.jpg',
    summary:
      'A welcoming two-story brick dental and professional building pairing classic architectural proportions, copper awning accents, and warm natural daylight for patients and staff.',
  },
  {
    id: 'salt-flats-living',
    title: 'Salt Flats Living',
    category: 'multifamily',
    categoryLabel: 'Multifamily',
    location: 'Salt Lake City, UT',
    scale: 'Urban Multifamily',
    image: '/images/portfolio/salt-flats.jpg',
    summary:
      'Warm cedar cladding meets bold blackened steel at the entry of Salt Flats Living, creating an inviting street presence rooted in Utah’s modern industrial character.',
  },
  {
    id: 'virgilia-office',
    title: 'Virgilia Terrace',
    category: 'commercial',
    categoryLabel: 'Retail & Office',
    location: 'Utah',
    scale: 'Commercial Office',
    image: '/images/portfolio/virgilia-office-dusk.jpg',
    summary:
      'Defined by sweeping cantilevered canopies, stone accent walls, and expansive curtain-wall glazing, Virgilia Terrace makes a confident architectural statement at twilight.',
  },
  {
    id: 'deseret-home',
    title: 'Deseret Book — The Home',
    category: 'commercial',
    categoryLabel: 'Retail & Office',
    location: 'Salt Lake City, UT',
    scale: 'Flagship Retail',
    image: '/images/portfolio/deseret-home.jpg',
    summary:
      'An architectural shop-in-shop concept inside City Creek Center featuring a warm wood gable frame, gallery display walls, and cohesive interior wayfinding.',
  },
  {
    id: 'promontory-residence',
    title: 'Promontory Custom Home',
    category: 'residential',
    categoryLabel: 'Residential',
    location: 'Park City, UT',
    scale: 'Custom Estate',
    image: '/images/portfolio/promontory-residence.jpg',
    summary:
      'Layered flat rooflines, dry-stacked stone, and warm anodized metal panels anchor this contemporary mountain estate effortlessly into its high-desert surroundings.',
  },
  {
    id: 'vineyard-industrial',
    title: 'Vineyard Flex Industrial',
    category: 'industrial',
    categoryLabel: 'Industrial',
    location: 'Vineyard, UT',
    scale: 'Industrial / Commercial',
    image: '/images/portfolio/vineyard-industrial.jpg',
    summary:
      'Clean masonry elevations, disciplined dark bronze glazing, and high-clearance bay doors deliver durable functionality with refined architectural curb appeal.',
  },
  {
    id: 'the-whitney-interiors',
    title: 'The Whitney — Resident Lounge',
    category: 'multifamily',
    categoryLabel: 'Multifamily',
    location: 'Salt Lake City, UT',
    scale: 'Interior Design',
    image: '/images/portfolio/the-whitney-lounge.jpg',
    summary:
      'Layered geometric tile, custom oak built-ins, sculptural brass lighting, and rich burgundy accents turn shared amenity space into a warm neighborhood retreat.',
  },
  {
    id: 'keetley-ridge',
    title: 'Keetley Ridge',
    category: 'residential',
    categoryLabel: 'Residential',
    location: 'Heber Valley, UT',
    scale: 'Interior Design',
    image: '/images/portfolio/keetley-ridge-entry.jpg',
    summary:
      'Sunlit entry volumes pair slate stone flooring, minimalist steel railings, and natural white oak stairs for timeless mountain-modern calm.',
  },
];
