export type LoginStoreDto = {
  id: string;
  slug: string;
  name: string;
  photoUrl?: string;
};

export interface LoginResponseDto {
  name: string;
  token: string;
  store: LoginStoreDto;
}
