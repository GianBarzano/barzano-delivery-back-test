import { UpdateProductPhotoUseCase } from "../../../application/use-case/UpdateProductPhotoUseCase";
import { makeProductRepository } from "../repository/makeProductRepository";
import { makePublishStorePublicJsonUseCase } from "./makePublishStorePublicJsonUseCase";

export function makeUpdateProductPhotoUseCase() {
  return new UpdateProductPhotoUseCase(
    makeProductRepository(),
    makePublishStorePublicJsonUseCase()
  );
}
