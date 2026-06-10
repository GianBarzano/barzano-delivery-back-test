import { CatalogGroupDto } from "./CatalogResponseDto";

export type PublicStoreDto = {
  id: string;
  slug: string;
  name: string;
  phone?: string;
  address?: string;
  lat?: number;
  lng?: number;
  photoUrl?: string;
};

export type PublicStoreJsonDto = {
  store: PublicStoreDto;
  groups: CatalogGroupDto[];
};
