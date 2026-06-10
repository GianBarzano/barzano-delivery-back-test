export type CatalogProductDto = {
  id: string;
  productGroupId: string;
  name: string;
  price: number;
  order: number;
  photoUrl?: string;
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
