export const FORM_URL = 'http://forms.gle/XwesNJqtxoAYNQch9';
export const INSTAGRAM_URL = 'https://www.instagram.com/miami_pressure_cleaning?lqvp=Mm85aWo5eW02ODR4';
export const PHONE_DISPLAY = '305.924.4624';
export const PHONE_LINK = 'tel:+13059244624';

export type Service = {
  title: string;
  slug: string;
  description: string;
  image: string;
  eyebrow: string;
  areas: string[];
};

export const services: Service[] = [
  {
    title: 'Residential Pressure Cleaning',
    slug: 'residential',
    eyebrow: 'For your home',
    description: "Refresh your home's exterior surfaces and improve its overall appearance with careful, professional pressure cleaning.",
    image: '/home-exterior.jpg',
    areas: ['Home exteriors', 'Driveways', 'Sidewalks', 'Patios'],
  },
  {
    title: 'Commercial Pressure Cleaning',
    slug: 'commercial',
    eyebrow: 'For your business',
    description: 'Maintain a clean and welcoming business environment with exterior pressure cleaning for commercial properties.',
    image: '/commercial-exterior.jpg',
    areas: ['Building exteriors', 'Entryways', 'Walkways', 'Business surroundings'],
  },
  {
    title: 'Driveway Cleaning',
    slug: 'driveway',
    eyebrow: 'Concrete care',
    description: 'Remove accumulated dirt, grime, and surface buildup to give your driveway a cleaner, refreshed appearance.',
    image: '/driveway-cleaning.jpg',
    areas: ['Concrete driveways', 'Paved driveways', 'Driveway entrances', 'Exterior concrete'],
  },
  {
    title: 'Sidewalk Cleaning',
    slug: 'sidewalk',
    eyebrow: 'A clearer welcome',
    description: 'Clean exterior walkways and sidewalks to create a more presentable and inviting property.',
    image: '/sidewalk-cleaning.jpg',
    areas: ['Residential sidewalks', 'Commercial walkways', 'Concrete paths', 'Entryway walkways'],
  },
  {
    title: 'Patio Cleaning',
    slug: 'patio',
    eyebrow: 'Outdoor living',
    description: 'Refresh your outdoor living areas by cleaning accumulated dirt and buildup from suitable patio surfaces.',
    image: '/patio-cleaning.jpg',
    areas: ['Concrete patios', 'Entertaining areas', 'Paved patios', 'Poolside hard surfaces'],
  },
  {
    title: 'Fence Cleaning',
    slug: 'fence',
    eyebrow: 'A fresh boundary',
    description: 'Improve the appearance of your outdoor boundaries with professional cleaning for suitable fence materials.',
    image: '/fence-cleaning.jpg',
    areas: ['Vinyl fences', 'Wood fences', 'Concrete fences', 'Suitable exterior materials'],
  },
];

export const faqs = [
  {
    question: 'What areas do you serve?',
    answer: 'Miami Pressure Cleaning serves residential and commercial customers throughout South Florida. Contact us to confirm availability at your property.',
  },
  {
    question: 'How do I request a quote?',
    answer: 'Call 305.924.4624 or use the quote form. You can also submit your request through our existing inquiry form and share the surfaces you would like cleaned.',
  },
  {
    question: 'Can every exterior surface be pressure cleaned?',
    answer: 'Surface material and condition should always be assessed first. Cleaning methods and pressure levels are selected based on what is suitable for the property.',
  },
  {
    question: 'Do you clean residential and commercial properties?',
    answer: 'Yes. We offer residential and commercial exterior cleaning services, including driveways, sidewalks, patios, fences, and other suitable surfaces.',
  },
];

export const galleryItems = [
  { title: 'Tropical residential exterior', category: 'Residential Cleaning', image: '/home-exterior.jpg' },
  { title: 'Pressure washing in action', category: 'Driveways', image: '/pressure-washing.jpg' },
  { title: 'Commercial architecture', category: 'Commercial Cleaning', image: '/commercial-exterior.jpg' },
  { title: 'Outdoor walkway detail', category: 'Sidewalks', image: '/sidewalk-cleaning.jpg' },
  { title: 'Outdoor patio setting', category: 'Patios', image: '/patio-cleaning.jpg' },
  { title: 'White fence and greenery', category: 'Fences', image: '/fence-cleaning.jpg' },
  { title: 'Clean concrete texture', category: 'Driveways', image: '/driveway-cleaning.jpg' },
  { title: 'Residential curb appeal', category: 'Residential Cleaning', image: '/home-exterior.jpg' },
];
