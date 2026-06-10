import { UpdateStoreUseCase } from "../../../application/use-case/UpdateStoreUseCase";
import { makeStoreRepository } from "../repository/makeStoreRepository";
import { makePublishStorePublicJsonUseCase } from "./makePublishStorePublicJsonUseCase";

export function makeUpdateStoreUseCase() {
  return new UpdateStoreUseCase(
    makeStoreRepository(),
    makePublishStorePublicJsonUseCase()
  );
}
