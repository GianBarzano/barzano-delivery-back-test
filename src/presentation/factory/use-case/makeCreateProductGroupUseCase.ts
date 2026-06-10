import { CreateProductGroupUseCase } from "../../../application/use-case/CreateProductGroupUseCase";
import { makeProductGroupRepository } from "../repository/makeProductGroupRepository";
import { makePublishStorePublicJsonUseCase } from "./makePublishStorePublicJsonUseCase";

export function makeCreateProductGroupUseCase() {
  return new CreateProductGroupUseCase(
    makeProductGroupRepository(),
    makePublishStorePublicJsonUseCase()
  );
}
