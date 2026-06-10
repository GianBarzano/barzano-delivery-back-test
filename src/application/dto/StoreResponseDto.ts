export type StoreResponseDto = {
  id: string;
  slug: string;
  name: string;
  phone?: string;
  address?: string;
  lat?: number;
  lng?: number;
  photoUrl?: string;
  plan: string;
};
