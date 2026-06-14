export type CatalogProductOptionDto = {
  id: string;
  name: string;
  price: number;
};

export type CatalogProductOptionGroupDto = {
  id: string;
  title: string;
  required: boolean;
  selectionMode: "single" | "multiple";
  minChoices: number;
  maxChoices: number;
  options: CatalogProductOptionDto[];
};

export type CatalogProductDto = {
  id: string;
  productGroupId: string;
  name: string;
  price: number;
  order: number;
  photoUrl?: string;
  description?: string;
  available?: boolean;
  optionGroups?: CatalogProductOptionGroupDto[];
};

export type CatalogGroupDto = {
  id: string;
  name: string;
  order: number;
  products: CatalogProductDto[];
};

export type CatalogResponseDto = {
  groups: CatalogGroupDto[];
};
