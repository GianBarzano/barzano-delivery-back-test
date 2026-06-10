import { UpdateProductUseCase } from "../../../application/use-case/UpdateProductUseCase";
import { makeProductGroupRepository } from "../repository/makeProductGroupRepository";
import { makeProductRepository } from "../repository/makeProductRepository";
import { makePublishStorePublicJsonUseCase } from "./makePublishStorePublicJsonUseCase";

export function makeUpdateProductUseCase() {
  return new UpdateProductUseCase(
    makeProductRepository(),
    makeProductGroupRepository(),
    makePublishStorePublicJsonUseCase()
  );
}
