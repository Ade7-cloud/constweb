export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  specifications: { label: string; value: string }[];
  badge: string;
  image: string;
}

export interface MaterialCalculationResult {
  blocksNeeded: number;
  cementBagsForBlocks: number;
  sandTons: number;
  cementBagsForPlaster?: number;
}

export interface QuoteRequest {
  fullName: string;
  phoneNumber: string;
  email: string;
  serviceCategory: string;
  projectLocation: string;
  quantityOrScope: string;
  notes: string;
}
