import { DeleteProductUseCase } from "../../../application/use-case/DeleteProductUseCase";
import { makeProductRepository } from "../repository/makeProductRepository";
import { makePublishStorePublicJsonUseCase } from "./makePublishStorePublicJsonUseCase";

export function makeDeleteProductUseCase() {
  return new DeleteProductUseCase(
    makeProductRepository(),
    makePublishStorePublicJsonUseCase()
  );
}
