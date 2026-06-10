import { UpdateProductPhotoUseCase } from "../../../application/use-case/UpdateProductPhotoUseCase";
import { makeProductRepository } from "../repository/makeProductRepository";

export function makeUpdateProductPhotoUseCase() {
  return new UpdateProductPhotoUseCase(makeProductRepository());
}
