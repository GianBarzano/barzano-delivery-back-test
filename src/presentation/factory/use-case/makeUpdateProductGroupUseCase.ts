import { UpdateProductGroupUseCase } from "../../../application/use-case/UpdateProductGroupUseCase";
import { makeProductGroupRepository } from "../repository/makeProductGroupRepository";
import { makePublishStorePublicJsonUseCase } from "./makePublishStorePublicJsonUseCase";

export function makeUpdateProductGroupUseCase() {
  return new UpdateProductGroupUseCase(
    makeProductGroupRepository(),
    makePublishStorePublicJsonUseCase()
  );
}
