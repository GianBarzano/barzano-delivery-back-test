import { StoreResponseDto } from "../dto/StoreResponseDto";
import { NotFoundError } from "../error/NotFoundError";
import { StoreRepository } from "../repository/StoreRepository";

export class FindStoreUseCase {
  constructor(
    private readonly storeRepository: StoreRepository
  ) {}

  async exec(storeId: string): Promise<StoreResponseDto> {
    const store = await this.storeRepository.findById(storeId);

    if (!store) {
      throw new NotFoundError("Loja");
    }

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
