export type ProductSelectionMode = "single" | "multiple";

export interface ProductOption {
  id: string;
  name: string;
  price: number;
}

export interface ProductOptionGroup {
  id: string;
  title: string;
  required: boolean;
  selectionMode: ProductSelectionMode;
  minChoices: number;
  maxChoices: number;
  options: ProductOption[];
}

export class Product {
  id: string;
  storeId: string;
  productGroupId: string;
  name: string;
  price: number;
  order: number;
  photoUrl?: string;
  description?: string;
  available?: boolean;
  optionGroups?: ProductOptionGroup[];
}
