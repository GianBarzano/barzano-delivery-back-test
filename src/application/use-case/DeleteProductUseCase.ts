import { Product } from "../../domain/Product";
import { NotFoundError } from "../error/NotFoundError";
import { ProductRepository } from "../repository/ProductRepository";
import { PublishStorePublicJsonUseCase } from "./PublishStorePublicJsonUseCase";

export class DeleteProductUseCase {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly publishStorePublicJsonUseCase: PublishStorePublicJsonUseCase
  ) {}

  async exec(storeId: string, productId: string): Promise<Product> {
    const product = await this.productRepository.findById(storeId, productId);

    if (!product) {
      throw new NotFoundError("Produto");
    }

    await this.productRepository.delete(storeId, productId);
    await this.publishStorePublicJsonUseCase.exec(storeId);

    return product;
  }
}
