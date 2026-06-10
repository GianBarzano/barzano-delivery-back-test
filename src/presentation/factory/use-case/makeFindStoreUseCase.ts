import { FindStoreUseCase } from "../../../application/use-case/FindStoreUseCase";
import { makeStoreRepository } from "../repository/makeStoreRepository";

export function makeFindStoreUseCase() {
  return new FindStoreUseCase(makeStoreRepository());
}
