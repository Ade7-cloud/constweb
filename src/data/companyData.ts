import { ServiceItem } from '../types';
import heroImg from '../assets/images/hero_construction_1787832079883.jpg';
import blockImg from '../assets/images/block_moulding_1787832096801.jpg';
import cementImg from '../assets/images/cement_supply_1787832111945.jpg';
import materialsImg from '../assets/images/building_materials_1787832135385.jpg';
import engineersImg from '../assets/images/engineers_site_1787832151835.jpg';

export const IMAGES = {
  hero: heroImg,
  blockMoulding: blockImg,
  cementSupply: cementImg,
  buildingMaterials: materialsImg,
  engineers: engineersImg,
};

export const COMPANY_INFO = {
  name: "FARUSAT",
  legalName: "FARUSAT Nigeria Limited",
  rcNumber: "RC 1894204",
  tagline: "Precision Block Moulding, Direct Cement Supply & Engineering Excellence",
  description: "FARUSAT is a premier Nigerian building materials supplier and construction contractor. We specialize in high-density machine-vibrated blocks, wholesale cement distribution, premium structural building materials, and deploying certified civil engineers and skilled site labourers across Nigeria.",
  phonePrimary: "07016433383",
  phoneFormatted: "0701 643 3383",
  whatsappNumber: "07016433383",
  whatsappLink: "https://wa.me/2347016433383?text=Hello%20FARUSAT,%20I%20would%20like%20to%20inquire%20about%20materials%20and%20services.",
  email: "abdulganiyufaruqadeshina@gmail.com",
  depots: [
    {
      title: "Lagos Main Yard & Plant",
      address: "Km 18, Lekki-Epe Expressway, Adjacent Chevron Toll, Lagos State",
      focus: "Block Moulding Plant, Cement Distribution & Materials Yard"
    },
    {
      title: "Ikorodu Production Facility",
      address: "Industrial Axis, Sagamu-Ikorodu Road, Ikorodu, Lagos State",
      focus: "Automated Vibrating Machines & Paver Moulding Hub"
    },
    {
      title: "Abuja Regional Depot",
      address: "Plot 88, Idu Industrial Area Phase 1, Abuja FCT",
      focus: "Northern Distribution Hub & Engineering Site Offices"
    }
  ],
  stats: [
    { value: "3.5M+", label: "Blocks Moulded & Delivered" },
    { value: "24/7", label: "Prompt Site Offloading" },
    { value: "100%", label: "Lab-Tested Cured Strength" },
    { value: "480+", label: "Completed Site Projects" }
  ]
};

export const SERVICES: ServiceItem[] = [
  {
    id: "block-moulding",
    title: "Block Moulding",
    category: "Manufacturing",
    badge: "Machine-Vibrated",
    image: blockImg,
    shortDesc: "Industrial-grade 9\" and 6\" sandcrete blocks, interlocking pavers, and kerb stones with zero dust dilution.",
    fullDesc: "Our block yard employs automated multi-vibration hydraulic machines with precise cement-to-sand ratio batching. Every block is cured with clean potable water for minimum 14 days, producing zero-breakage structural blocks that meet SON and Nigerian Building Code standards.",
    features: [
      "9-Inch Hollow & Solid Sandcrete Blocks",
      "6-Inch Load-bearing & Partition Blocks",
      "Interlocking Paving Stones (60mm & 80mm Heavy Duty)",
      "Road Kerbs, Drainage Channels & Parapet Blocks",
      "Sharp river sand mix with no mud or soil contamination"
    ],
    specifications: [
      { label: "Compressive Strength", value: "3.5 N/mm² to 4.5 N/mm²" },
      { label: "Daily Output", value: "15,000+ Units Daily" },
      { label: "Standard Ratio", value: "1 bag cement : 25-30 blocks max" },
      { label: "Curing Duration", value: "14 - 21 Days Water Sprayed" }
    ]
  },
  {
    id: "cement-sales",
    title: "Cement Sales",
    category: "Wholesale & Retail",
    badge: "Factory Direct",
    image: cementImg,
    shortDesc: "Direct authorized factory supply of Dangote, BUA, and Lafarge cement by retail bags and trailer loads.",
    fullDesc: "As an accredited major distributor, we guarantee 100% factory-fresh cement free from moisture caking or counterfeit repackaging. We supply site deliveries ranging from 50 bags to full 600–900 bag articulated trailer dispatches with offloading teams.",
    features: [
      "Dangote 3X 42.5R Grade (High Early Strength)",
      "BUA Cement 42.5R and 32.5 Grade",
      "Elephant Supaset Lafarge Cement",
      "Direct Trailer Load Deliveries (600 - 900 Bags)",
      "Retail Site Supply with offloading personnel"
    ],
    specifications: [
      { label: "Packaging", value: "50kg Sealed Kraft Poly Bags" },
      { label: "Truck Capacity", value: "600 / 900 Bag Trailers" },
      { label: "Delivery Speed", value: "Same-Day / Scheduled Site Drop" },
      { label: "Quality Guarantee", value: "Zero Hardened Bags, 100% Fresh" }
    ]
  },
  {
    id: "building-materials",
    title: "Building Materials",
    category: "Supply & Logistics",
    badge: "Direct Quarry & Mill",
    image: materialsImg,
    shortDesc: "High-yield TMT steel rods, Ogun sharp sand, clean granite aggregates, BRC wire mesh, and formwork timber.",
    fullDesc: "We supply essential foundation and structural building components directly from primary quarries and certified steel mills. Save on contractor markups by purchasing bulk aggregates and structural steel directly through our verified fleet.",
    features: [
      "High-Yield TMT Iron Rods (8mm, 10mm, 12mm, 16mm, 20mm, 25mm)",
      "Clean Sharp River Sand (Ogun River / Epe Dredged)",
      "Granite Aggregates (3/4\", 1/2\", Stone Base, Stone Dust)",
      "Structural BRC Mesh, Binding Wire & Nails",
      "Hardwood Marine Plywood & 2x3 / 2x4 Timber Planks"
    ],
    specifications: [
      { label: "Steel Standard", value: "Fe 500 TMT (SON Certified)" },
      { label: "Aggregate Sizes", value: "1/2\" (12mm), 3/4\" (20mm), Dust" },
      { label: "Sand Delivery", value: "20-Tonne & 30-Tonne Tipper Trucks" },
      { label: "Rebar Bundles", value: "Full standard factory lengths (12m)" }
    ]
  },
  {
    id: "labour-and-engineers",
    title: "Labourers & Engineers",
    category: "Workforce & Site Ops",
    badge: "COREN & Vetted",
    image: engineersImg,
    shortDesc: "Certified civil & structural site engineers, experienced site foremen, skilled masons, and verified labour crews.",
    fullDesc: "Overcome the headaches of unreliable site workers. We deploy COREN-registered civil engineers for supervision, precision block-layers, experienced iron benders, carpentry formwork masters, and disciplined day labourers on short-term or full project retainers.",
    features: [
      "COREN / NSE Registered Civil & Structural Engineers",
      "Resident Site Supervisors & Quality Control Foremen",
      "Master Masons (Block layers, Plasterers, Screeders)",
      "Certified Iron Benders & Formwork Carpenters",
      "Managed Daily Labourer Crews for Concrete Casting & Offloading"
    ],
    specifications: [
      { label: "Deployment Scope", value: "Daily, Weekly, or Full Project Turnkey" },
      { label: "Site Supervision", value: "Daily Logs, Concrete Slump & Batch Checks" },
      { label: "Vetting Standard", value: "100% Background-Checked & Guild Certified" },
      { label: "Safety Compliance", value: "Equipped with PPE (Boots, Helmets, Vests)" }
    ]
  }
];

export const CORE_VALUES = [
  {
    number: "01",
    title: "Zero Compromise on Ratios",
    desc: "We strictly refuse the common industry shortcut of stretching cement over too many blocks. Every batch is hydraulically vibrated and measured for high compressive load capacity."
  },
  {
    number: "02",
    title: "Direct Price Transparency",
    desc: "Direct mill and factory access means honest, real-time Nigerian market rates with no hidden middleman inflation on cement, steel rods, or granite supply."
  },
  {
    number: "03",
    title: "Reliable Site Offloading",
    desc: "Construction delays cost money. Our dedicated tippers and trailers arrive on schedule with capable offloaders to keep your site moving without disruption."
  },
  {
    number: "04",
    title: "Vetted Professional Talent",
    desc: "From registered civil engineers ensuring structural safety to disciplined masons and day labourers, we provide workforce integrity you can trust on site."
  }
];

export const FREQUENT_QUESTIONS = [
  {
    q: "How many 9-inch blocks can a trailer or tipper deliver to my site?",
    a: "A standard 20-tonne truck carries roughly 1,000 to 1,200 standard 9-inch sandcrete blocks or 1,500 to 1,800 6-inch blocks safely without excessive transit breakage."
  },
  {
    q: "What is your minimum order for factory-price cement?",
    a: "We fulfill retail site deliveries from 50 bags upwards, as well as whole trailer loads (600 bags or 900 bags) direct from Dangote, BUA, or Lafarge factories with full transit insurance."
  },
  {
    q: "How quickly can you deploy labourers or site engineers?",
    a: "For standard daily labour crews and masons in Lagos and Abuja, deployment can be scheduled with 24 hours notice. Full-time site engineers can be mobilised within 48 hours."
  },
  {
    q: "Do you deliver materials outside Lagos and Abuja?",
    a: "Yes. We regularly supply bulk cement, steel rods, and materials across Ogun, Oyo, Rivers, Anambra, Edo, and Kano states."
  }
];
