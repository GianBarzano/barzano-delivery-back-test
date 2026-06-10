import { Product } from "../../domain/Product";
import { NotFoundError } from "../error/NotFoundError";
import { ValidationError } from "../error/ValidationError";
import { ProductGroupRepository } from "../repository/ProductGroupRepository";
import { ProductRepository } from "../repository/ProductRepository";
import { PublishStorePublicJsonUseCase } from "./PublishStorePublicJsonUseCase";

export type UpdateProductInput = {
  name?: string;
  price?: number;
  productGroupId?: string;
  photoUrl?: string;
};

export class UpdateProductUseCase {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly productGroupRepository: ProductGroupRepository,
    private readonly publishStorePublicJsonUseCase: PublishStorePublicJsonUseCase
  ) {}

  async exec(
    storeId: string,
    productId: string,
    input: UpdateProductInput
  ): Promise<Product> {
    const product = await this.productRepository.findById(storeId, productId);

    if (!product) {
      throw new NotFoundError("Produto");
    }

    if (
      input.productGroupId &&
      input.productGroupId !== product.productGroupId
    ) {
      const productGroup = await this.productGroupRepository.findById(
        storeId,
        input.productGroupId
      );

      if (!productGroup) {
        throw new NotFoundError("Grupo de produto");
      }

      product.productGroupId = input.productGroupId;
    }

    if (input.name && input.name !== product.name) {
      const exists = await this.productRepository.findByName(
        storeId,
        product.productGroupId,
        input.name
      );

      if (exists && exists.id !== productId) {
        throw new ValidationError("Produto já existe");
      }

      product.name = input.name;
    }

    if (typeof input.price === "number") {
      product.price = input.price;
    }

    if (typeof input.photoUrl === "string") {
      product.photoUrl = input.photoUrl;
    }

    const updatedProduct = await this.productRepository.update(product);

    await this.publishStorePublicJsonUseCase.exec(storeId);

    return updatedProduct;
  }
}
