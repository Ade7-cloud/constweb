export interface MaterialItem {
  id: string;
  name: string;
  category: 'blocks' | 'cement' | 'steel' | 'aggregates' | 'timber' | 'workforce';
  unit: string;
  unitPrice: number;
  description: string;
  defaultStep: number;
  weightPerUnitKg?: number; // for total tonnage estimates
  popular?: boolean;
}

export const MATERIAL_CATEGORIES = [
  { id: 'all', label: 'All Materials' },
  { id: 'blocks', label: 'Blocks & Masonry' },
  { id: 'cement', label: 'Cement Brands' },
  { id: 'steel', label: 'TMT Steel & Mesh' },
  { id: 'aggregates', label: 'Sand & Granite' },
  { id: 'timber', label: 'Timber & Formwork' },
  { id: 'workforce', label: 'Engineers & Labour' },
] as const;

export const MATERIAL_CATALOG: MaterialItem[] = [
  // Blocks
  {
    id: 'block-9inch',
    name: '9-Inch Sandcrete Block (Machine-Vibrated)',
    category: 'blocks',
    unit: 'piece',
    unitPrice: 1.5,
    description: 'High-density load-bearing 9" hollow block. Zero dust, potable-water cured.',
    defaultStep: 100,
    weightPerUnitKg: 22,
    popular: true,
  },
  {
    id: 'block-6inch',
    name: '6-Inch Sandcrete Block (Machine-Vibrated)',
    category: 'blocks',
    unit: 'piece',
    unitPrice: 1.2,
    description: 'Structural partition and fence 6" vibrated block. High compressive strength.',
    defaultStep: 100,
    weightPerUnitKg: 16,
    popular: true,
  },
  {
    id: 'paver-60mm',
    name: 'Interlocking Paving Stones (60mm)',
    category: 'blocks',
    unit: 'piece',
    unitPrice: 0.85,
    description: 'Heavy duty vehicular driveway interlocking stones (approx 38 pcs/sqm).',
    defaultStep: 100,
    weightPerUnitKg: 3.5,
  },
  {
    id: 'kerb-stone',
    name: 'Road Kerb Stone & Drainage Channel',
    category: 'blocks',
    unit: 'piece',
    unitPrice: 3.5,
    description: 'Hydraulically cast drainage kerb and roadway perimeter edging.',
    defaultStep: 20,
    weightPerUnitKg: 45,
  },

  // Cement
  {
    id: 'cement-dangote',
    name: 'Dangote 3X Cement (50kg Bag)',
    category: 'cement',
    unit: 'bag',
    unitPrice: 10.0,
    description: 'Grade 42.5R high early strength cement for foundations, slabs & columns.',
    defaultStep: 50,
    weightPerUnitKg: 50,
    popular: true,
  },
  {
    id: 'cement-bua',
    name: 'BUA Cement (50kg Bag)',
    category: 'cement',
    unit: 'bag',
    unitPrice: 9.7,
    description: 'Grade 42.5R premium strength factory sealed cement bag.',
    defaultStep: 50,
    weightPerUnitKg: 50,
    popular: true,
  },
  {
    id: 'cement-lafarge',
    name: 'Lafarge Elephant Supaset Cement (50kg Bag)',
    category: 'cement',
    unit: 'bag',
    unitPrice: 8.0,
    description: 'Rapid hardening structural cement for rapid formwork stripping.',
    defaultStep: 50,
    weightPerUnitKg: 50,
    popular: true,
  },

  // Steel
  {
    id: 'steel-10mm',
    name: '10mm TMT High-Yield Steel Rod (12m)',
    category: 'steel',
    unit: 'rod (12m)',
    unitPrice: 5.0,
    description: 'High-tensile ribbed rebar for lintels, stirrups, rings & ground beams.',
    defaultStep: 20,
    weightPerUnitKg: 7.4,
    popular: true,
  },
  {
    id: 'steel-12mm',
    name: '12mm TMT High-Yield Steel Rod (12m)',
    category: 'steel',
    unit: 'rod (12m)',
    unitPrice: 7.5,
    description: 'Standard structural rebar for floor slabs, columns and deck beams.',
    defaultStep: 20,
    weightPerUnitKg: 10.7,
    popular: true,
  },
  {
    id: 'steel-16mm',
    name: '16mm TMT High-Yield Steel Rod (12m)',
    category: 'steel',
    unit: 'rod (12m)',
    unitPrice: 13.5,
    description: 'Heavy structural columns, deep raft foundations, and high-load beams.',
    defaultStep: 10,
    weightPerUnitKg: 19.0,
  },
  {
    id: 'steel-8mm',
    name: '8mm TMT Steel Rod (12m)',
    category: 'steel',
    unit: 'rod (12m)',
    unitPrice: 3.5,
    description: 'Column links, stirrups, and parapet reinforcement.',
    defaultStep: 20,
    weightPerUnitKg: 4.7,
  },
  {
    id: 'steel-20mm',
    name: '20mm TMT High-Yield Steel Rod (12m)',
    category: 'steel',
    unit: 'rod (12m)',
    unitPrice: 21.0,
    description: 'Industrial multi-storey foundation rebar.',
    defaultStep: 10,
    weightPerUnitKg: 29.6,
  },
  {
    id: 'binding-wire',
    name: 'Annealed Binding Wire (25kg Roll)',
    category: 'steel',
    unit: 'roll (25kg)',
    unitPrice: 18.0,
    description: 'Flexible soft annealed wire for tying reinforcement rebar cages.',
    defaultStep: 1,
    weightPerUnitKg: 25,
  },
  {
    id: 'brc-mesh',
    name: 'BRC Reinforcement Wire Mesh (A142 Sheet)',
    category: 'steel',
    unit: 'sheet',
    unitPrice: 35.0,
    description: 'Structural steel mesh for German floor slabs and driveway ground paving.',
    defaultStep: 5,
    weightPerUnitKg: 32,
  },

  // Aggregates & Sand
  {
    id: 'sand-sharp',
    name: 'Clean Sharp River Sand',
    category: 'aggregates',
    unit: 'ton',
    unitPrice: 20.0,
    description: 'Silt-free dredged sharp river sand for concrete casting & block moulding.',
    defaultStep: 10,
    weightPerUnitKg: 1000,
    popular: true,
  },
  {
    id: 'granite-stones',
    name: 'Granite Crushed Stones (3/4" - 20mm)',
    category: 'aggregates',
    unit: 'ton',
    unitPrice: 25.0,
    description: 'Clean quarry granite stones for high compressive strength concrete mixes.',
    defaultStep: 10,
    weightPerUnitKg: 1000,
    popular: true,
  },
  {
    id: 'stone-dust',
    name: 'Quarry Stone Dust',
    category: 'aggregates',
    unit: 'ton',
    unitPrice: 18.0,
    description: 'Fine crushed stone base for interlocking paving and hollow block mixes.',
    defaultStep: 10,
    weightPerUnitKg: 1000,
  },
  {
    id: 'hardcore-stones',
    name: 'Hardcore Stone Rubble (Foundation Base)',
    category: 'aggregates',
    unit: 'ton',
    unitPrice: 16.0,
    description: 'Heavy foundation stone boulders for DPC filling and swampy site bases.',
    defaultStep: 10,
    weightPerUnitKg: 1000,
  },

  // Timber & Formwork
  {
    id: 'timber-2x3',
    name: '2x3 Hardwood Timber Plank (12ft)',
    category: 'timber',
    unit: 'piece',
    unitPrice: 2.2,
    description: 'Straight seasoned timber for formwork bracing and roof carcass.',
    defaultStep: 20,
    weightPerUnitKg: 8,
  },
  {
    id: 'timber-2x4',
    name: '2x4 Hardwood Timber Plank (12ft)',
    category: 'timber',
    unit: 'piece',
    unitPrice: 3.0,
    description: 'Structural framing timber for column formwork and decking props.',
    defaultStep: 20,
    weightPerUnitKg: 11,
  },
  {
    id: 'marine-plywood',
    name: 'Marine Film-Faced Plywood (18mm / 3/4")',
    category: 'timber',
    unit: 'sheet',
    unitPrice: 28.0,
    description: 'Smooth water-resistant shuttering board for architectural fair-faced concrete.',
    defaultStep: 5,
    weightPerUnitKg: 30,
  },
  {
    id: 'wire-nails',
    name: 'Construction Wire Nails (3" & 4" - 25kg Bag)',
    category: 'timber',
    unit: 'bag (25kg)',
    unitPrice: 25.0,
    description: 'Heavy-gauge galvanized steel nails for formwork carpentry.',
    defaultStep: 1,
    weightPerUnitKg: 25,
  },

  // Workforce & Engineering
  {
    id: 'workforce-engineer',
    name: 'COREN Certified Site Engineer',
    category: 'workforce',
    unit: 'hour',
    unitPrice: 5.0,
    description: 'On-site technical supervision, slump tests, levels & quality assurance.',
    defaultStep: 8,
    popular: true,
  },
  {
    id: 'workforce-labourer',
    name: 'General Site Labourer / Concrete Crew',
    category: 'workforce',
    unit: 'hour',
    unitPrice: 5.0,
    description: 'Disciplined manual site workforce for offloading, mixing and casting.',
    defaultStep: 8,
    popular: true,
  },
  {
    id: 'workforce-mason',
    name: 'Master Mason / Block Layer',
    category: 'workforce',
    unit: 'hour',
    unitPrice: 5.0,
    description: 'Precision blocklaying, plumb-line alignment and lintel casting.',
    defaultStep: 8,
  },
  {
    id: 'workforce-ironbender',
    name: 'Skilled Iron Bender & Steel Fixer',
    category: 'workforce',
    unit: 'hour',
    unitPrice: 5.0,
    description: 'Rebar cutting, bending, cage fabrication and stirrup placement.',
    defaultStep: 8,
  },
];

export interface ProjectPreset {
  id: string;
  name: string;
  description: string;
  items: Record<string, number>;
}

export const PROJECT_PRESETS: ProjectPreset[] = [
  {
    id: 'preset-fence-100ft',
    name: 'Perimeter Fence (100ft / 30m Run, 8-Coaches High)',
    description: 'Approx 1,000 pcs 6-inch blocks + 20 bags Dangote cement + 6 tons sand + iron rods + labour',
    items: {
      'block-6inch': 1000,
      'cement-dangote': 20,
      'sand-sharp': 6,
      'steel-10mm': 24,
      'binding-wire': 1,
      'workforce-mason': 24,
      'workforce-labourer': 24,
    }
  },
  {
    id: 'preset-bungalow-shell',
    name: '3-Bedroom Bungalow Wall Shell (Approx 3,200 Blocks)',
    description: '3,200 pcs 9-inch blocks + 65 bags Dangote cement + 20 tons sharp sand + 10mm/12mm rebar + engineer',
    items: {
      'block-9inch': 3200,
      'cement-dangote': 65,
      'sand-sharp': 20,
      'steel-10mm': 40,
      'steel-12mm': 30,
      'binding-wire': 2,
      'timber-2x3': 40,
      'timber-2x4': 30,
      'workforce-engineer': 40,
      'workforce-mason': 80,
      'workforce-labourer': 80,
    }
  },
  {
    id: 'preset-german-floor',
    name: 'Ground German Floor Slab Casting (120 sqm)',
    description: '45 bags Dangote cement + 15 tons sharp sand + 20 tons granite + BRC mesh + labour crew',
    items: {
      'cement-dangote': 45,
      'sand-sharp': 15,
      'granite-stones': 20,
      'brc-mesh': 8,
      'timber-2x4': 20,
      'workforce-engineer': 16,
      'workforce-labourer': 40,
    }
  }
];
