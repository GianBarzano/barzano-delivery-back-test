import { ProductGroup } from "../../domain/ProductGroup";
import { NotFoundError } from "../error/NotFoundError";
import { ValidationError } from "../error/ValidationError";
import { ProductGroupRepository } from "../repository/ProductGroupRepository";
import { PublishStorePublicJsonUseCase } from "./PublishStorePublicJsonUseCase";

export class UpdateProductGroupUseCase {
  constructor(
    private readonly productGroupRepository: ProductGroupRepository,
    private readonly publishStorePublicJsonUseCase: PublishStorePublicJsonUseCase
  ) {}

  async exec(storeId: string, productGroupId: string, name: string): Promise<ProductGroup> {
    const productGroup = await this.productGroupRepository.findById(
      storeId,
      productGroupId
    );

    if (!productGroup) {
      throw new NotFoundError("Grupo de produto");
    }

    const exists = await this.productGroupRepository.findByName(storeId, name);

    if (exists && exists.id !== productGroupId) {
      throw new ValidationError("Grupo de produto já existe");
    }

    productGroup.name = name;

    const updatedProductGroup = await this.productGroupRepository.update(productGroup);

    await this.publishStorePublicJsonUseCase.exec(storeId);

    return updatedProductGroup;
  }
}
