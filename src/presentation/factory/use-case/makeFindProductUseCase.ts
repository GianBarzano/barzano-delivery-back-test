import { FindProductUseCase } from "../../../application/use-case/FindProductUseCase";
import { makeProductRepository } from "../repository/makeProductRepository";

export function makeFindProductUseCase() {
  return new FindProductUseCase(makeProductRepository());
}
