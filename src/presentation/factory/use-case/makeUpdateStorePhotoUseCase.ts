import { UpdateStorePhotoUseCase } from "../../../application/use-case/UpdateStorePhotoUseCase";
import { makeStoreRepository } from "../repository/makeStoreRepository";
import { makePublishStorePublicJsonUseCase } from "./makePublishStorePublicJsonUseCase";

export function makeUpdateStorePhotoUseCase() {
  return new UpdateStorePhotoUseCase(
    makeStoreRepository(),
    makePublishStorePublicJsonUseCase()
  );
}
