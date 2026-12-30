export interface ServiceItem {
  id: string;
  tabLabel: string;
  title: string;
  description: string;
  bullets: string[];
  image: string;
  imageAlt: string;
}

/**
 * Core 5 Services extracted from 2026.12.15 - DAN'S CUT.pptx (Slides 22–26)
 * and supplemented by https://jzw-a.com/ capabilities.
 */
export const SERVICES: ServiceItem[] = [
  {
    id: 'architecture',
    tabLabel: 'Architecture',
    title: 'Architectural Design',
    description:
      'JZW offers full-service architectural design and documentation services. We strive to serve as a trusted advisor from early schematic planning and construction documentation through construction completion.',
    bullets: [
      'Site planning & master programming',
      'Schematic design & design development',
      'Construction documents & permitting (48 states)',
      'Construction administration & field support',
    ],
    image: '/images/portfolio/virgilia-office-dusk.jpg',
    imageAlt: 'Virgilia Terrace architectural exterior at twilight',
  },
  {
    id: 'interior-design',
    tabLabel: 'Interior Design',
    title: 'Interior Design',
    description:
      'Our full-service interior design team is here to help with any of your project needs, no matter how big or small. We work collaboratively with our architects, clients, contractors, and subconsultants to bring your vision to reality.',
    bullets: [
      'Space planning & test-fits',
      'Custom millwork, finishes & material palettes',
      'Lighting, FF&E & spatial branding',
      'Hospitality, clinical, retail & residential interiors',
    ],
    image: '/images/portfolio/the-whitney-lounge.jpg',
    imageAlt: 'Designed resident lounge interior with custom wood cabinetry and geometric tile',
  },
  {
    id: 'development-advisory',
    tabLabel: 'Development Advisory',
    title: 'Development Advisory',
    description:
      'The decisions that determine a project get made before design begins. Which site. What program. Which approvals path. How the capital stack shapes the building. JZW’s development team helps owners make those calls well and stays alongside through delivery.',
    bullets: [
      'Feasibility studies, budgeting & proforma support',
      'Site analysis & entitlement strategies',
      'Owner-side advisory from contract through closeout',
      'In-house development perspective across asset classes',
    ],
    image: '/images/portfolio/the-whitney.jpg',
    imageAlt: 'The Whitney mixed-use multifamily development',
  },
  {
    id: 'visualization-vr',
    tabLabel: 'Visualization & VR',
    title: 'Visualization and VR',
    description:
      'Our integration of BIM software allows us to quickly and efficiently produce marketing-ready renderings and immersive walkthroughs of your project at every step of the way.',
    bullets: [
      'Photorealistic interior & exterior renderings',
      'Project flythrough animations',
      'Virtual reality (VR) project walkthroughs',
      'Early stakeholder & entitlement visual reviews',
    ],
    image: '/images/portfolio/johnson-backyard.jpg',
    imageAlt: 'Photorealistic architectural rendering of the Johnson Residence backyard',
  },
  {
    id: 'condition-assessment',
    tabLabel: 'Condition Assessment',
    title: 'Condition Assessment',
    description:
      'Using LiDAR laser-measuring technology—originally adopted for our National Park Service projects—JZW creates accurate, cost-effective as-built drawings and thoroughly inspects existing structures to guide renovation and stewardship.',
    bullets: [
      'LiDAR 3D laser scanning & point-cloud capture',
      'Accurate existing-building as-built drawings',
      'Facility & historic condition assessments',
      'Renovation, adaptive reuse & capital planning',
    ],
    image: '/images/portfolio/st-regis-deer-valley.jpg',
    imageAlt: 'St. Regis Deer Valley alpine architectural complex',
  },
];
