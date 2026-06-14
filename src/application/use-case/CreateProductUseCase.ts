import { Product, ProductOptionGroup } from "../../domain/Product";
import { NotFoundError } from "../error/NotFoundError";
import { ValidationError } from "../error/ValidationError";
import { ProductGroupRepository } from "../repository/ProductGroupRepository";
import { ProductRepository } from "../repository/ProductRepository";
import { PublishStorePublicJsonUseCase } from "./PublishStorePublicJsonUseCase";

export class CreateProductUseCase {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly productGroupRepository: ProductGroupRepository,
    private readonly publishStorePublicJsonUseCase: PublishStorePublicJsonUseCase
  ) {}

  async exec(
    storeId: string,
    productGroupId: string,
    name: string,
    price = 0,
    photoUrl?: string,
    description?: string,
    available = true,
    optionGroups: ProductOptionGroup[] = []
  ): Promise<Product> {
    const productGroup = await this.productGroupRepository.findById(
      storeId,
      productGroupId
    );

    if (!productGroup) {
      throw new NotFoundError("Grupo de produto");
    }

    const exists = await this.productRepository.findByName(
      storeId,
      productGroupId,
      name
    );

    if (exists) {
      throw new ValidationError("Produto já existe");
    }

    const last = await this.productRepository.findLast(storeId, productGroupId);

    const product = new Product();
    product.name = name;
    product.price = price;
    product.storeId = storeId;
    product.productGroupId = productGroupId;
    product.order = last ? last.order + 1 : 1;
    product.photoUrl = photoUrl;
    product.description = description;
    product.available = available;
    product.optionGroups = optionGroups;

    const newProduct = await this.productRepository.create(product);

    await this.publishStorePublicJsonUseCase.exec(storeId);

    return newProduct;
  }
}
