import { ProductGroup } from "../../domain/ProductGroup";
import { ValidationError } from "../error/ValidationError";
import { ProductGroupRepository } from "../repository/ProductGroupRepository";
import { PublishStorePublicJsonUseCase } from "./PublishStorePublicJsonUseCase";

export class CreateProductGroupUseCase {
  constructor(
    private readonly productGroupRepository: ProductGroupRepository,
    private readonly publishStorePublicJsonUseCase: PublishStorePublicJsonUseCase
  ) {}

  async exec(storeId: string, name: string): Promise<ProductGroup> {
    const exists = await this.productGroupRepository.findByName(storeId, name);

    if (exists) {
      throw new ValidationError("Grupo de produto já existe");
    }

    const last = await this.productGroupRepository.findLast(storeId);

    const productGroup = new ProductGroup();
    productGroup.name = name;
    productGroup.storeId = storeId;
    productGroup.order = last ? last.order + 1 : 1;

    const newProductGroup = await this.productGroupRepository.create(
      productGroup
    );

    await this.publishStorePublicJsonUseCase.exec(storeId);

    return newProductGroup;
  }
}
