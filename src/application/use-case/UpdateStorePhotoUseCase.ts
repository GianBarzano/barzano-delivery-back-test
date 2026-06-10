import { Store } from "../../domain/Store";
import { NotFoundError } from "../error/NotFoundError";
import { StoreRepository } from "../repository/StoreRepository";
import { PublishStorePublicJsonUseCase } from "./PublishStorePublicJsonUseCase";

export class UpdateStorePhotoUseCase {
  constructor(
    private readonly storeRepository: StoreRepository,
    private readonly publishStorePublicJsonUseCase: PublishStorePublicJsonUseCase
  ) {}

  async exec(storeId: string, photoUrl: string): Promise<Store> {
    const store = await this.storeRepository.findById(storeId);

    if (!store) {
      throw new NotFoundError("Loja");
    }

    store.photoUrl = photoUrl;

    const updatedStore = await this.storeRepository.update(store);
    await this.publishStorePublicJsonUseCase.exec(storeId);

    return updatedStore;
  }
}
