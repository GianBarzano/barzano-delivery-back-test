import { CreateProductUseCase } from "../../../application/use-case/CreateProductUseCase";
import { makeProductGroupRepository } from "../repository/makeProductGroupRepository";
import { makeProductRepository } from "../repository/makeProductRepository";
import { makePublishStorePublicJsonUseCase } from "./makePublishStorePublicJsonUseCase";

export function makeCreateProductUseCase() {
  return new CreateProductUseCase(
    makeProductRepository(),
    makeProductGroupRepository(),
    makePublishStorePublicJsonUseCase()
  );
}
