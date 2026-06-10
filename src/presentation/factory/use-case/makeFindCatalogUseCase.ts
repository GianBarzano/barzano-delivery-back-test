import { FindCatalogUseCase } from "../../../application/use-case/FindCatalogUseCase";
import { makeProductGroupRepository } from "../repository/makeProductGroupRepository";
import { makeProductRepository } from "../repository/makeProductRepository";

export function makeFindCatalogUseCase() {
  return new FindCatalogUseCase(
    makeProductGroupRepository(),
    makeProductRepository()
  );
}
