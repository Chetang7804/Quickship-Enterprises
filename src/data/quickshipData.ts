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
  orderFulfilment: '/src/assets/images/order-fulfilment.jpeg',
  packagingServices: '/src/assets/images/packaging-services.jpeg',
  ecommerceShipping: '/src/assets/images/e-commerces_shipping.jpeg',
  b2bCourierServices: '/src/assets/images/b2b-courier-service.webp',
  cod: '/src/assets/images/cod.webp',
  ndrManagement: '/src/assets/images/ndr-management.webp',
  packerAndMovers: '/src/assets/images/packer-and-movers.webp',
  returnPickup: '/src/assets/images/return-pickup.webp',
} as const;

export const SITE_INFO = {
  brandName: 'QuickShip Enterprises',
  shortName: 'Quick Ship',
  tagline: 'Hassle Free Shipping',
  phone: '7697414880',
  email: 'support@quickshipenterprises.com',
  address: 'Quickship Enterprises, 656 Lig Sector -B, Indore, Madhya Pradesh, 452001',
  contactAddressLine1: 'Quickship Enterprises, 656 Lig Sector -B, Indore, Madhya Pradesh, 452001',
  contactAddressLine2: 'Quickship Enterprises, 656 Lig Sector -B, Indore, Madhya Pradesh, 452001',
  hours: 'Mon - Sat: 10:00 AM to 6:00 PM',
  facebook: 'https://www.facebook.com/share/1DEjur2YHi/',
  instagram: 'https://www.instagram.com/quickshipinternationalcourier?gwpx=MTJoZGdoMGVmZ3BubA==',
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
  'Quick Ship Enterprises provides courier, shipping and logistics solutions for individuals, online sellers and businesses, including domestic and international shipping, B2B transportation, order fulfilment and reverse pickup services.';

export const FOOTER_SERVICES = [
  'Domestic Courier Services',
  'International Courier Services',
  'B2B Courier Services',
  'E-commerce Shipping',
  'Order Fulfilment Services',
  'COD Remittance / Early COD',
  'NDR Management and Follow-ups',
  'Packaging Services',
  'Packers & Movers',
  'Reverse Pickup Services',
];

export const HERO_QUICK_SERVICES = [
  {
    id: 'domestic',
    title: 'Domestic Courier Services',
    subtitle: 'Pan-India Delivery',
    icon: 'globe',
    route: '/services' as PageRoute,
  },
  {
    id: 'international',
    title: 'International Courier Services',
    subtitle: '220+ Countries',
    icon: 'plane',
    route: '/services' as PageRoute,
  },
  {
    id: 'b2b',
    title: 'B2B Courier Services',
    subtitle: 'Bulk Shipments',
    icon: 'warehouse',
    route: '/services' as PageRoute,
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Shipping',
    subtitle: 'For Online Sellers',
    icon: 'truck',
    route: '/services' as PageRoute,
  },
  {
    id: 'fulfilment',
    title: 'Order Fulfilment Services',
    subtitle: 'Processing & Dispatch',
    icon: 'package',
    route: '/services' as PageRoute,
  },
  {
    id: 'reverse',
    title: 'Reverse Pickup Services',
    subtitle: 'Easy Returns',
    icon: 'refresh',
    route: '/services' as PageRoute,
  },
];

export const INTERNATIONAL_SHIPPING = {
  kicker: 'International Courier Services',
  title: 'International Shipping Made Easy',
  text: 'Quick Ship Enterprises provides international courier solutions for individuals and businesses. We support cross-border parcel shipping with shipment processing, tracking assistance and coordination throughout the shipping process.',
  points: [
  'International parcel shipping solutions',
  'Support for cross-border shipments',
  'Shipment processing and tracking assistance',
  'International shipping coordination',
  ],
};

export const KEY_ADVANTAGES = {
  kicker: 'Our Offerings',
  title: 'Key Advantages That Make Us Different',
  text: 'Shipping options and pricing details based on shipment requirements.',
  items: [
    {
      icon: 'zap',
      title: 'Swift Deliveries',
      text: 'Courier and shipping solutions designed to support different delivery requirements.',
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
      title: 'Shipping Coverage',
      text: 'Courier and shipping solutions for different locations and delivery requirements.',
    },
  ],
};

export const ABOUT_ENTERPRISE = {
  kicker: 'About Quickship Enterprises',
  title: "Elevate Your Business with Quick Ship's Lightning-Fast Deliveries",
  text: 'Quick Ship Enterprises provides comprehensive logistics and courier solutions for individuals, online sellers and businesses. From domestic and international courier services to B2B shipping, order fulfilment, COD remittance, NDR management, packaging, relocation and reverse pickups, we help simplify shipping and transportation requirements.',
  badge: 'Certified Company',
  tabs: [
  {
    id: 'domestic',
    label: 'Domestic Courier Services',
    detail:
      'Pan-India courier services for reliable parcel pickup and delivery across India.',
  },
  {
    id: 'international',
    label: 'International Courier Services',
    detail:
      'Worldwide courier services connecting businesses and individuals with 220+ countries.',
  },
  {
    id: 'b2b',
    label: 'B2B Courier Services',
    detail:
      'Bulk shipment and commercial goods transportation solutions for businesses.',
  },
  {
    id: 'ecommerce',
    label: 'E-commerce Shipping',
    detail:
      'Shipping solutions designed for online sellers and marketplaces.',
  },
  {
    id: 'fulfilment',
    label: 'Order Fulfilment Services',
    detail:
      'Order processing, dispatch and shipping coordination for businesses.',
  },
  {
    id: 'cod',
    label: 'COD Remittance / Early COD',
    detail:
      'Cash on Delivery collection and remittance services for businesses.',
  },
  {
    id: 'ndr',
    label: 'NDR Management and Follow-ups',
    detail:
      'Non-Delivery Report management, customer follow-ups and delivery reattempt coordination.',
  },
  {
    id: 'packaging',
    label: 'Packaging Services',
    detail:
      'Parcel packaging and shipment preparation before dispatch.',
  },
  {
    id: 'packers-movers',
    label: 'Packers & Movers',
    detail:
      'Household shifting, office relocation and goods transportation services.',
  },
  {
    id: 'reverse',
    label: 'Reverse Pickup Services',
    detail:
      'Return pickup and reverse logistics management for shipments.',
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
  title: 'NDR Management and Follow-ups',
  sub: 'NDR management, customer follow-ups and reattempt coordination to help manage non-delivery cases.',
  text: 'Manage non-delivery cases with NDR follow-ups, customer communication and delivery reattempt coordination. Contact our team to learn more about our NDR management services.',
};

export const DATA_POWER = {
  kicker: 'Committed to Your Success:',
  title:
    'Harnessing Data Power and Seamless API Integration to Boost Your Conversion Rate',
  items: [
    {
      icon: 'Box',
      title: 'Multiple Shipping Solutions',
      text: 'Domestic, international and business courier services.',
    },
    {
      icon: 'Truck',
      title: 'Courier Service Coordination',
      text: 'Shipping support for businesses and e-commerce sellers.',
    },
    {
      icon: 'clock',
      title: 'Business Shipping Support',
      text: 'Solutions for B2B and bulk shipping requirements.',
    },
    {
      icon: 'plug',
      title: 'Customer Assistance',
      text: 'Get assistance for shipping enquiries and service-related questions.',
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
      text: 'Start shipping your parcels with Quick Ship and manage your delivery requirements through our shipping solutions.',
    },
    {
      title: 'Track Shipments',
      text: "Keep track of every parcel's journey in real time using our intuitive tracking system.",
    },
    {
      title: 'Enjoy Support',
      text: 'Contact our team for assistance with your courier, shipping and delivery requirements.',
    },
  ],
};

export const EARLY_COD = {
  kicker: 'Unleash Unrestricted Cash Flow',
  title: 'COD Remittance Options for Businesses',
  sub: 'COD remittance options to support businesses in managing their cash flow.',
  benefits: [
    'Maintain smooth cash flow',
    'Reinvest faster in your business',
    'Scale without payment delays',
  ],
  closing: 'Get paid faster. Grow faster.',
};

export const TESTIMONIALS = {
  headline: 'Logistics Solutions Built Around Your Business',
  strip: 'We provide courier and logistics solutions for domestic, international and business shipping needs.',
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
  'Quick Ship Enterprises is focused on providing courier, shipping and logistics solutions for individuals and businesses. Our services include domestic and international courier services, B2B transportation, e-commerce shipping, order fulfilment, COD remittance, NDR management, packaging, relocation and reverse pickups.',
  mission:
  'Our mission is to provide practical courier, shipping and logistics solutions that help individuals and businesses manage their transportation and delivery requirements.',
  vision:
  'Our vision is to make courier and logistics services easier to access and manage by providing practical shipping and transportation solutions for individuals and businesses.',
  values:
  'Integrity, customer focus and continuous improvement guide the way we approach courier, shipping and logistics services.',
  reliableTitle: 'Complete Courier and Logistics Solutions for Businesses.',
  reliableText:
  'Quick Ship Enterprises offers courier, shipping and logistics solutions for individuals and businesses. Our services cover domestic and international shipping, bulk transportation, order fulfilment, COD remittance, NDR management, packaging, relocation and reverse pickups.',
  features: [
    {
      title: 'Daily COD remittance',
      text: 'COD collection and remittance support for eligible shipments.',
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
    title: 'Domestic Courier Services',
    subtitle: 'Pan-India Shipping and Delivery',
    description:
      'Reliable domestic courier services for shipping parcels across India with convenient delivery solutions.',
    image: IMAGES.expressTruck,
    highlights: ['Pan-India shipping', 'Domestic parcel delivery', 'Shipping support'],
  },
  {
    id: 'international-courier',
    title: 'International Courier Services',
    subtitle: 'Worldwide Shipping',
    description:
      'International courier services connecting India with more than 220 countries for reliable worldwide shipping.',
    image: IMAGES.oceanCargo,
    highlights: ['220+ countries', 'Worldwide parcel shipping', 'International delivery support'],
  },
  {
    id: 'b2b-courier',
    title: 'B2B Courier Services',
    subtitle: 'Bulk and Commercial Shipments',
    description:
      'Transportation solutions for businesses requiring bulk shipments and commercial goods movement.',
    image: IMAGES.b2bCourierServices,
    highlights: ['Bulk shipments', 'Commercial goods transportation', 'Business shipping support'],
  },
  {
    id: 'ecommerce-shipping',
    title: 'E-commerce Shipping',
    subtitle: 'Shipping for Online Sellers',
    description:
      'Shipping solutions designed for online sellers and marketplaces to manage their customer deliveries.',
    image: IMAGES.ecommerceShipping,
    highlights: ['Online seller shipping', 'Marketplace deliveries', 'Order dispatch support'],
  },
  {
    id: 'order-fulfilment',
    title: 'Order Fulfilment Services',
    subtitle: 'Order Processing and Dispatch',
    description:
      'Order fulfilment support covering order processing, dispatch coordination and shipping management.',
    image: IMAGES.orderFulfilment,
    highlights: ['Order processing', 'Dispatch coordination', 'Shipping coordination'],
  },
  {
    id: 'cod-remittance',
    title: 'COD Remittance / Early COD',
    subtitle: 'Faster COD Payments',
    description:
      'Cash on Delivery collection and remittance services to help businesses manage their COD payments.',
    image: IMAGES.cod,
    highlights: ['COD collection', 'COD remittance', 'Early COD services'],
  },
  {
    id: 'ndr-management',
    title: 'NDR Management and Follow-ups',
    subtitle: 'Non-Delivery Resolution',
    description:
      'NDR management services including customer follow-ups and delivery reattempt coordination.',
    image: IMAGES.ndrManagement,
    highlights: ['NDR management', 'Customer follow-ups', 'Delivery reattempt coordination'],
  },
  {
    id: 'packaging-services',
    title: 'Packaging Services',
    subtitle: 'Shipment Preparation',
    description:
      'Packaging assistance and parcel preparation to help get shipments ready for dispatch.',
    image: IMAGES.packagingServices,
    highlights: ['Parcel packaging', 'Shipment preparation', 'Dispatch readiness'],
  },
  {
    id: 'packers-movers',
    title: 'Packers & Movers',
    subtitle: 'Household and Office Relocation',
    description:
      'Relocation and transportation services for household shifting, office relocation and goods movement.',
    image: IMAGES.packerAndMovers,
    highlights: ['Household shifting', 'Office relocation', 'Goods transportation'],
  },
  {
    id: 'reverse-pickup',
    title: 'Reverse Pickup Services',
    subtitle: 'Returns and Reverse Logistics',
    description:
      'Reverse pickup services for managing customer returns and coordinating reverse logistics.',
    image: IMAGES.returnPickup,
    highlights: ['Return pickups', 'Reverse shipments', 'Reverse logistics management'],
  },
];


export const PARTNER_COURIERS = [
  { name: 'Delhivery' },
  { name: 'Ecom-Express'},
  { name: 'FedEx'},
  { name: 'DHL'},
  { name: 'Blue-Dart'},
  { name: 'Ekart'},
  { name: 'UPS'},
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
