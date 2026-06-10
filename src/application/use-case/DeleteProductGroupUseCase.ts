import { ProductGroup } from "../../domain/ProductGroup";
import { NotFoundError } from "../error/NotFoundError";
import { ProductGroupRepository } from "../repository/ProductGroupRepository";
import { PublishStorePublicJsonUseCase } from "./PublishStorePublicJsonUseCase";

export class DeleteProductGroupUseCase {
  constructor(
    private readonly productGroupRepository: ProductGroupRepository,
    private readonly publishStorePublicJsonUseCase: PublishStorePublicJsonUseCase
  ) {}

  async exec(storeId: string, productGroupId: string): Promise<ProductGroup> {
    const productGroup = await this.productGroupRepository.findById(
      storeId,
      productGroupId
    );

    if (!productGroup) {
      throw new NotFoundError("Grupo de produto");
    }

    await this.productGroupRepository.delete(storeId, productGroupId);
    await this.publishStorePublicJsonUseCase.exec(storeId);

    return productGroup;
  }
}
