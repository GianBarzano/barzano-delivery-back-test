import { PublishStorePublicJsonUseCase } from "../../../application/use-case/PublishStorePublicJsonUseCase";
import { makeProductGroupRepository } from "../repository/makeProductGroupRepository";
import { makeProductRepository } from "../repository/makeProductRepository";
import { makeStoreRepository } from "../repository/makeStoreRepository";
import { makeStorageService } from "../service/makeStorageService";

export function makePublishStorePublicJsonUseCase() {
  return new PublishStorePublicJsonUseCase(
    makeStoreRepository(),
    makeProductGroupRepository(),
    makeProductRepository(),
    makeStorageService()
  );
}
