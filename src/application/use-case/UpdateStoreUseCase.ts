import { StoreResponseDto } from "../dto/StoreResponseDto";
import { NotFoundError } from "../error/NotFoundError";
import { ValidationError } from "../error/ValidationError";
import { StoreRepository } from "../repository/StoreRepository";
import { PublishStorePublicJsonUseCase } from "./PublishStorePublicJsonUseCase";

export type UpdateStoreInput = {
  name?: string;
  phone?: string;
  slug?: string;
  address?: string;
  lat?: number;
  lng?: number;
  photoUrl?: string;
};

export class UpdateStoreUseCase {
  constructor(
    private readonly storeRepository: StoreRepository,
    private readonly publishStorePublicJsonUseCase: PublishStorePublicJsonUseCase
  ) {}

  async exec(storeId: string, input: UpdateStoreInput): Promise<StoreResponseDto> {
    const store = await this.storeRepository.findById(storeId);

    if (!store) {
      throw new NotFoundError("Loja");
    }

    if (input.slug && input.slug !== store.slug) {
      const exists = await this.storeRepository.findBySlug(input.slug);

      if (exists && exists.id !== storeId) {
        throw new ValidationError("Slug já existe");
      }

      store.slug = input.slug;
    }

    if (input.name) {
      store.name = input.name;
    }

    if (input.phone) {
      store.phone = input.phone;
    }

    if (input.address) {
      store.address = input.address;
    }

    if (typeof input.lat === "number") {
      store.lat = input.lat;
    }

    if (typeof input.lng === "number") {
      store.lng = input.lng;
    }

    if (typeof input.photoUrl === "string") {
      store.photoUrl = input.photoUrl;
    }

    await this.storeRepository.update(store);
    await this.publishStorePublicJsonUseCase.exec(storeId);

    return {
      id: store.id,
      slug: store.slug,
      name: store.name,
      phone: store.phone,
      address: store.address,
      lat: store.lat,
      lng: store.lng,
      photoUrl: store.photoUrl,
      plan: store.plan,
    };
  }
}
