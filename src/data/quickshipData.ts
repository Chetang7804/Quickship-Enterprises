export type PageRoute =
  | '/'
  | '/services'
  | '/rate-calculator'
  | '/about'
  | '/contact'
  | '/dashboard'
  | '/login'
  | '/signup'
  | '/privacy-policy'
  | '/terms-and-conditions'
  | '/refund-and-returns-policy'
  | '/shipping-policy'
  | '/shop';

export const IMAGES = {
  heroFleet: '/src/assets/images/hero_logistics_fleet_1797245318652.jpg',
  airFreight: '/src/assets/images/service_air_freight_1797245319304.jpg',
  oceanCargo: '/src/assets/images/service_ocean_cargo_1797245318443.jpg',
  expressTruck: '/src/assets/images/service_express_truck_1797245320131.jpg',
  warehouseTeam: '/src/assets/images/about_warehouse_team_1797245321449.jpg',
  supportAgent: '/src/assets/images/contact_support_agent_1797245320471.jpg',
  reverseLogistics: '/src/assets/images/service_reverse_logistics_1797246172478.png',
  rateCalculator: '/src/assets/images/rate_calculator_parcels_1797246542851.jpg',
  heroServices: '/src/assets/images/hero_services_cargo_1797246869921.jpg',
  heroAbout: '/src/assets/images/hero_about_facility_1797246871369.jpg',
  heroShop: '/src/assets/images/hero_shop_dispatch_1797246871928.jpg',
  heroLegal: '/src/assets/images/hero_legal_compliance_1797246872439.jpg',
} as const;

export const SITE_INFO = {
  brandName: 'QuickShip Enterprises',
  shortName: 'Quick Ship',
  tagline: 'Hassle Free Shipping',
  phone: '7697414880',
  email: 'enterprisesquickship@gmail.com',
  address: 'Quickship Enterprises, 656 Lig Sector -B, Indore, Madhya Pradesh, 452001',
  contactAddressLine1: 'Indore, Madhya Pradesh Quickship Enterprises',
  contactAddressLine2: '656 Lig Sector -B, Scheme No 71, Indore, Madhya Pradesh, 452001',
  hours: 'Mon - Sat: 09am - 08pm',
  facebook: 'https://www.facebook.com/share/17u9zaBLf7/',
  instagram: 'https://www.instagram.com/delhiveryfranchise/',
  whatsapp: 'https://wa.me/917697414880',
};

export const NAV_LINKS: { label: string; to: PageRoute }[] = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Rate Calculator', to: '/rate-calculator' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const POLICY_LINKS: { label: string; to: PageRoute }[] = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms and conditions', to: '/terms-and-conditions' },
  { label: 'Refund and Returns Policy', to: '/refund-and-returns-policy' },
  { label: 'Shipping Policy', to: '/shipping-policy' },
  { label: 'Delivery Rate Calculator', to: '/rate-calculator' },
  { label: 'Shop', to: '/shop' },
];

export const FOOTER_DESCRIPTION =
  'Quick Ship is a leading provider of e-commerce fulfillment solutions, specializing in order fulfillment, package delivery management, and tracking services';

export const FOOTER_SERVICES = [
  'Order Fulfillment',
  'Package Delivery Management',
  'Tracking Solutions',
];

export const HERO_QUICK_SERVICES = [
  {
    id: 'domestic',
    title: 'Domestic Shipping',
    subtitle: 'Fast & Affordable',
    icon: 'globe',
    route: '/services' as PageRoute,
  },
  {
    id: 'international',
    title: 'International Shipping',
    subtitle: 'Worldwide Reach',
    icon: 'plane',
    route: '/services' as PageRoute,
  },
  {
    id: 'air',
    title: 'Air Freight',
    subtitle: 'Speedy Air Cargo',
    icon: 'zap',
    route: '/services' as PageRoute,
  },
  {
    id: 'surface',
    title: 'Surface Transport',
    subtitle: 'Cost-Effective',
    icon: 'truck',
    route: '/services' as PageRoute,
  },
  {
    id: 'bulk',
    title: 'Bulk Shipping',
    subtitle: 'For Businesses',
    icon: 'warehouse',
    route: '/services' as PageRoute,
  },
  {
    id: 'reverse',
    title: 'Reverse Logistics',
    subtitle: 'Easy Returns',
    icon: 'refresh',
    route: '/services' as PageRoute,
  },
];

export const INTERNATIONAL_SHIPPING = {
  kicker: 'International Shipping Services',
  title: 'International Shipping Made Easy',
  text: 'At Quickship Enterprises, we make international shipping fast, reliable, and hassle-free for businesses and individuals. Whether you’re shipping products overseas or expanding into global markets, our services are designed for smooth, transparent, and dependable delivery.',
  points: [
    'International Shipping starts from ₹300 per kg*',
    'Reliable global delivery',
    'Fast processing & tracking',
    'Complete support at every step',
  ],
};

export const KEY_ADVANTAGES = {
  kicker: 'Our Offerings',
  title: 'Key Advantages That Make Us Different',
  text: 'At Quick Ship Enterprises, we provide reliable and cost-effective courier solutions tailored for e-commerce sellers and businesses of all sizes.',
  items: [
    {
      icon: 'zap',
      title: 'Swift Deliveries',
      text: 'Fast and secure shipping to ensure on-time deliveries.',
    },
    {
      icon: 'pin',
      title: 'Real-Time Tracking',
      text: 'Track every shipment live from pickup to final delivery.',
    },
    {
      icon: 'wallet',
      title: 'Affordable Rates',
      text: 'Best-in-class pricing with transparent billing.',
    },
    {
      icon: 'map',
      title: 'Extensive Coverage',
      text: 'Nationwide service across 29,000+ pin codes.',
    },
  ],
};

export const ABOUT_ENTERPRISE = {
  kicker: 'About Quickship Enterprises',
  title: "Elevate Your Business with Quick Ship's Lightning-Fast Deliveries",
  text: 'Quick Ship is a leading e-commerce delivery solution dedicated to simplifying and streamlining your shipping experience. With our extensive network of carriers and cutting-edge technology, we ensure that your parcels reach their destinations swiftly, securely, and affordably.',
  badge: 'Certified Company',
  tabs: [
    {
      id: 'Domestic Shipping',
      label: 'Domestic Shipping',
      detail:
        'Pan-India coverage across 29,000+ pin codes with automated carrier allocation, COD remittance, and doorstep pickup.',
    },
    {
      id: 'Global Shipping',
      label: 'Global Shipping',
      detail:
        'Seamless cross-border logistics across 220+ countries starting from ₹300 per kg* with end-to-end customs support.',
    },
    {
      id: 'B to B Shipping',
      label: 'B to B Shipping',
      detail:
        'Heavy cargo, palletized freight, and multi-box B2B dispatches engineered for lower per-kg cost and SLA predictability.',
    },
  ],
};

export const STATS = [
  { label: 'Completed Delivery', prefix: '+', value: '159K' },
  { label: 'Satisfied Clients', prefix: '+', value: '97K' },
  { label: 'Countries', prefix: '', value: '220' },
  { label: 'Pin Codes', prefix: '+', value: '29K' },
];

export const AUTO_NDR = {
  title: 'Auto NDR Followups',
  sub: "Never Miss a Beat with Quick Ship's Automated Non-Delivery Resolution",
  text: 'Quick Ship Enterprises helps simplify your e-commerce deliveries with smart and reliable solutions. Get in touch with us to learn how we can support your business growth. Trust Quick Ship for smooth shipping that helps your business move forward.',
};

export const DATA_POWER = {
  kicker: 'Committed to Your Success:',
  title:
    'Harnessing Data Power and Seamless API Integration to Boost Your Conversion Rate',
  items: [
    {
      icon: 'refresh',
      title: 'Reduce RTO losses',
      text: 'Quick Ship reduces RTO by 30% helping you to make more profit from every shipment',
    },
    {
      icon: 'wallet',
      title: 'Reduce shipping cost',
      text: 'Our AI and ML models analyze 50+ parameters to and suggest couriers which reduce cost.',
    },
    {
      icon: 'clock',
      title: 'Deliver within hours',
      text: 'Quick Ship has the widest network of warehouses across India ensuring your orders are fulfilled within hours',
    },
    {
      icon: 'plug',
      title: 'Start shipping within seconds',
      text: 'One click integration with 50+ leading eCommerce platforms and marketplaces.',
    },
  ],
};

export const ONBOARDING_STEPS = {
  kicker: 'Get Your Shipments Moving',
  title: "It's Time to Start with Quick Ship!",
  items: [
    {
      title: 'Sign Up',
      text: 'Create your Quick Ship account by filling out a simple registration form with your details.',
    },
    {
      title: 'Add Details',
      text: 'Enter your business information, including your shipping preferences and parcel volume.',
    },
    {
      title: 'Explore Discounts',
      text: 'Discover personalized discounts based on your monthly parcel volume to maximize savings.',
    },
    {
      title: 'Start Shipping',
      text: 'Begin shipping your parcels hassle-free to over 29,000 pin codes & 220 countries with our leading carrier network.',
    },
    {
      title: 'Track Shipments',
      text: "Keep track of every parcel's journey in real time using our intuitive tracking system.",
    },
    {
      title: 'Enjoy Support',
      text: 'Our dedicated support team is available 24/7 to assist you with any queries or concerns.',
    },
  ],
};

export const EARLY_COD = {
  kicker: 'Unleash Unrestricted Cash Flow',
  title: "We don't make you wait for your money !!",
  sub: 'Get faster COD remittances with Quick Ship’s Early COD feature.',
  benefits: [
    'Maintain smooth cash flow',
    'Reinvest faster in your business',
    'Scale without payment delays',
  ],
  closing: 'Get paid faster. Grow faster.',
};

export const TESTIMONIALS = {
  headline: 'We Are Business Who Cares, And it Shows',
  strip: 'OVER 540 “5 STARS” REVIEWS AND CLIMBING',
  google: 'Rate Us on Google',
  count: '1,248 reviews',
  title: 'People Say The Nicest Things',
  text: 'Discover why our clients choose Quick Ship Enterprises for their e-commerce fulfillment needs through their testimonials',
  items: [
    {
      name: 'Anita Singh',
      role: 'E-commerce Store Owner',
      rating: 4.5,
      quote:
        'Quick Ship exceeded our expectations! Their streamlined order fulfillment process saved us time and money, and their dedicated support team ensured smooth operations.',
    },
    {
      name: 'Pawan Kumar',
      role: 'Online Retailer',
      rating: 4,
      quote:
        'Quick Ship’s fast deliveries and real-time tracking are fantastic. Highly recommended!',
    },
    {
      name: 'Piyush Rajwani',
      role: 'Small Business Owner',
      rating: 3.6,
      quote:
        'Quick Ship’s extensive network and affordable rates make them our go-to shipping partner.',
    },
  ],
};

export const ABOUT_PAGE = {
  company:
    "We're passionate about providing an exceptional shopping experience for each and every visitor. We strive to make your online shopping experience enjoyable and hassle-free. At Quick Shipping, we prioritize not only speed but also reliability, ensuring that each purchase arrives promptly and in pristine condition. Trust Quick Shipping to be your trusted partner in online retail, where every click brings you closer to satisfaction and convenience.",
  mission:
    'Our mission is simple: to redefine the online shopping experience by providing unparalleled convenience and efficiency. We understand that in today\'s fast-paced world, time is of the essence, which is why we are dedicated to delivering an exceptional level of service that prioritizes speed and reliability.',
  vision:
    'Our vision is to revolutionize the e-commerce landscape by setting a new standard of speed, efficiency, and reliability in product delivery. We envision a future where customers can shop with confidence, knowing that their orders will arrive swiftly and seamlessly, no matter where they are located.',
  values:
    'Integrity, Innovation, Customer First — transparent billing, automated NDR resolution, and dedicated support at every step of fulfillment.',
  reliableTitle: "India's most reliable and affordable ECommerce Shipping.",
  reliableText:
    'Our dedication to transparency, efficiency, and affordability has earned us the trust and loyalty of countless customers across the nation. As we continue to innovate and expand our offerings, we remain steadfast in our commitment to being India’s most reliable and affordable e-commerce shipping partner, empowering businesses to thrive in the digital age.',
  features: [
    {
      title: 'Daily COD remittance',
      text: 'Scale your business rapidly by receiving payments from your COD orders within 2 days of delivery',
    },
    {
      title: 'QuickShip Connect',
      text: 'Manage orders from all your storage locations with just one Quickship subscription.',
    },
    {
      title: 'QuickShip select',
      text: 'Increase your customer satisfaction rate while reducing your shipping cost with our most ideal delivery partner.',
    },
  ],
};

export const SERVICE_CARDS = [
  {
    id: 'domestic-courier',
    title: 'Domestic Courier',
    subtitle: 'Fast & Reliable Delivery',
    description:
      'Door-to-door express parcel delivery across 29,000+ Indian pin codes with real-time tracking and automated NDR followups.',
    image: IMAGES.expressTruck,
    highlights: ['29,000+ pin codes', 'Prepaid & COD supported', 'Automated pickup scheduling'],
  },
  {
    id: 'international-shipping',
    title: 'International Shipping',
    subtitle: 'Worldwide Reach',
    description:
      'International shipping starts from ₹300 per kg* across 220+ countries with reliable customs clearance and complete tracking.',
    image: IMAGES.oceanCargo,
    highlights: ['Starts from ₹300 per kg*', '220+ countries covered', 'Export documentation support'],
  },
  {
    id: 'air-freight',
    title: 'Air Freight',
    subtitle: 'Speedy Air Cargo',
    description:
      'Priority air cargo transit for time-critical e-commerce orders and commercial shipments needing next-day or 48-hour delivery.',
    image: IMAGES.airFreight,
    highlights: ['1–2 day metro transit', 'Priority airline uplift', 'High-value cargo care'],
  },
  {
    id: 'surface-transport',
    title: 'Surface Transport',
    subtitle: 'Cost Effective Transport',
    description:
      'Economical line-haul trucking routes engineered to keep per-kg shipping rates low for heavier parcels and regional deliveries.',
    image: IMAGES.heroFleet,
    highlights: ['Best per-kg surface rates', 'Pan-India line haul', 'Zero hidden surcharges'],
  },
  {
    id: 'bulk-shipping',
    title: 'B2B / Bulk Shipping',
    subtitle: 'For Businesses',
    description:
      'Multi-box, palletized, and warehouse-to-retail B2B distribution managed from all storage locations via QuickShip Connect.',
    image: IMAGES.warehouseTeam,
    highlights: ['QuickShip Connect multi-warehouse', 'Volume-based rate slabs', 'Dedicated account desk'],
  },
  {
    id: 'reverse-logistics',
    title: 'Reverse Logistics',
    subtitle: 'Easy Returns',
    description:
      'Streamlined reverse pickups with quality checks and auto NDR followups that reduce RTO losses by up to 30%.',
    image: IMAGES.reverseLogistics,
    highlights: ['Reduce RTO losses by 30%', 'Doorstep QC verification', 'Instant return summary'],
  },
];

export const PARTNER_COURIERS = [
  { name: 'Delhivery', performance: 96, tag: 'Pan-India Express' },
  { name: 'Blue Dart', performance: 93, tag: 'Priority Air' },
  { name: 'Ecom Express', performance: 90, tag: 'E-Commerce Specialist' },
  { name: 'Xpressbees', performance: 91, tag: 'Cost-Effective Surface' },
];

export interface CourierRateOption {
  courier: string;
  baseRate: number;
  perHalfKg: number;
  mode: 'Surface' | 'Air';
  eta: string;
  badge?: 'Cheapest' | 'Faster';
}

export const COURIER_RATE_CONFIG: CourierRateOption[] = [
  {
    courier: 'Delhivery',
    baseRate: 45,
    perHalfKg: 20,
    mode: 'Surface',
    eta: '2-3 Days',
    badge: 'Cheapest',
  },
  {
    courier: 'Blue Dart',
    baseRate: 70,
    perHalfKg: 40,
    mode: 'Air',
    eta: '1-2 Days',
    badge: 'Faster',
  },
  {
    courier: 'Ecom Express',
    baseRate: 65,
    perHalfKg: 30,
    mode: 'Surface',
    eta: '2-4 Days',
  },
  {
    courier: 'Xpressbees',
    baseRate: 70,
    perHalfKg: 35,
    mode: 'Surface',
    eta: '2-4 Days',
  },
];

export interface ShipmentRecord {
  id: string;
  destination: string;
  origin: string;
  courier: string;
  status: 'In Transit' | 'Delivered' | 'Picked Up' | 'NDR Raised';
  date: string;
  weight: string;
  amount: string;
  payment: 'Prepaid' | 'COD';
  steps: { label: string; location: string; time: string; completed: boolean }[];
}

export const SAMPLE_SHIPMENTS: ShipmentRecord[] = [
  {
    id: 'QST23456789',
    destination: 'Delhi',
    origin: 'Indore, MP',
    courier: 'Delhivery',
    status: 'In Transit',
    date: '25 Nov',
    weight: '1.2 kg',
    amount: '₹1,450',
    payment: 'COD',
    steps: [
      { label: 'Order Manifested', location: 'Indore Hub (452001)', time: '24 Nov, 09:40 AM', completed: true },
      { label: 'Picked Up by Courier', location: 'Indore Lig Sector-B', time: '24 Nov, 02:15 PM', completed: true },
      { label: 'In Transit to Destination Hub', location: 'Jaipur Sortation Center', time: '25 Nov, 06:30 AM', completed: true },
      { label: 'Out for Delivery', location: 'New Delhi (110001)', time: 'Estimated 26 Nov', completed: false },
    ],
  },
  {
    id: 'QST23456788',
    destination: 'Mumbai',
    origin: 'Indore, MP',
    courier: 'Blue Dart',
    status: 'Delivered',
    date: '24 Nov',
    weight: '0.8 kg',
    amount: '₹2,100',
    payment: 'Prepaid',
    steps: [
      { label: 'Order Manifested', location: 'Indore Hub (452001)', time: '22 Nov, 11:00 AM', completed: true },
      { label: 'Picked Up by Courier', location: 'Indore Lig Sector-B', time: '22 Nov, 04:20 PM', completed: true },
      { label: 'Arrived at Mumbai Air Hub', location: 'Mumbai Airport Facility', time: '23 Nov, 08:15 AM', completed: true },
      { label: 'Delivered to Recipient', location: 'Andheri West, Mumbai', time: '24 Nov, 01:45 PM', completed: true },
    ],
  },
  {
    id: 'QST23456787',
    destination: 'Bengaluru',
    origin: 'Indore, MP',
    courier: 'Ecom Express',
    status: 'Picked Up',
    date: '24 Nov',
    weight: '2.0 kg',
    amount: '₹980',
    payment: 'COD',
    steps: [
      { label: 'Order Manifested', location: 'Indore Hub (452001)', time: '24 Nov, 10:15 AM', completed: true },
      { label: 'Picked Up by Courier', location: 'Indore Lig Sector-B', time: '24 Nov, 05:30 PM', completed: true },
      { label: 'Line Haul Dispatch', location: 'In Transit', time: 'Pending', completed: false },
      { label: 'Out for Delivery', location: 'Bengaluru (560001)', time: 'Estimated 27 Nov', completed: false },
    ],
  },
];

export const MERCHANT_DATA = {
  kpis: [
    { label: 'Total Shipments', value: '1,250', trend: '+12%', positive: true },
    { label: 'Total Spend', value: '₹85,420', trend: '+8%', positive: true },
    { label: 'Wallet Balance', value: '₹12,500', trend: 'Ready to ship', positive: true },
    { label: 'NDR Alerts', value: '5', trend: 'Auto followup active', positive: false },
  ],
  volumeSeries: [
    { month: 'Jul', value: 210 },
    { month: 'Aug', value: 340 },
    { month: 'Sep', value: 460 },
    { month: 'Oct', value: 390 },
    { month: 'Nov', value: 580 },
    { month: 'Dec', value: 710 },
  ],
  codRemittance: {
    pendingAmount: '₹8,750',
    status: 'Pending',
    cycle: 'Early COD — within 2 days of delivery',
    lastSettled: '₹24,300 settled on 23 Nov',
  },
  invoices: [
    { id: 'INV-2026-114', period: 'Nov 16 – Nov 25', shipments: 142, amount: '₹12,840', status: 'Paid' },
    { id: 'INV-2026-109', period: 'Nov 01 – Nov 15', shipments: 218, amount: '₹19,620', status: 'Paid' },
    { id: 'INV-2026-098', period: 'Oct 16 – Oct 31', shipments: 195, amount: '₹17,450', status: 'Paid' },
  ],
};

export const ADMIN_DATA = {
  kpis: [
    { label: 'Total Shipments', value: '12,500', trend: '+15%', positive: true },
    { label: 'Merchants', value: '1,200', trend: '+10%', positive: true },
    { label: 'Revenue', value: '₹24.8L', trend: '+12%', positive: true },
    { label: 'Active Tickets', value: '45', trend: 'Avg response 18m', positive: false },
  ],
  monthlyBars: [
    { month: 'Jul', value: 42 },
    { month: 'Aug', value: 58 },
    { month: 'Sep', value: 71 },
    { month: 'Oct', value: 74 },
    { month: 'Nov', value: 83 },
    { month: 'Dec', value: 92 },
  ],
  revenueMix: [
    { label: 'Air', percent: 40, color: '#6D28D9' },
    { label: 'Surface', percent: 35, color: '#8B5CF6' },
    { label: 'Express', percent: 25, color: '#F59E0B' },
  ],
  recentActivity: [
    { title: 'New merchant registered - ABC Logistics', time: '2m ago', type: 'merchant' },
    { title: 'Shipment delivered - QST23456789', time: '1h ago', type: 'delivery' },
    { title: 'NDR raised - QST23456787', time: '1h ago', type: 'ndr' },
  ],
  merchantsList: [
    { name: 'ABC Logistics', city: 'Indore', monthlyOrders: 640, plan: 'QuickShip Connect', status: 'Active' },
    { name: 'Verve Kart India', city: 'Mumbai', monthlyOrders: 1420, plan: 'Enterprise', status: 'Active' },
    { name: 'Jaipur Looms Studio', city: 'Jaipur', monthlyOrders: 390, plan: 'Growth', status: 'Active' },
    { name: 'Deccan Organics', city: 'Bengaluru', monthlyOrders: 510, plan: 'QuickShip Connect', status: 'Active' },
  ],
};
