import { DeleteProductGroupUseCase } from "../../../application/use-case/DeleteProductGroupUseCase";
import { makeProductGroupRepository } from "../repository/makeProductGroupRepository";
import { makePublishStorePublicJsonUseCase } from "./makePublishStorePublicJsonUseCase";

export function makeDeleteProductGroupUseCase() {
  return new DeleteProductGroupUseCase(
    makeProductGroupRepository(),
    makePublishStorePublicJsonUseCase()
  );
}
