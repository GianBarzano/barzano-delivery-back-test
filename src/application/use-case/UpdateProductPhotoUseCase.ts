import { Product } from "../../domain/Product";
import { NotFoundError } from "../error/NotFoundError";
import { ProductRepository } from "../repository/ProductRepository";
import { PublishStorePublicJsonUseCase } from "./PublishStorePublicJsonUseCase";

export class UpdateProductPhotoUseCase {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly publishStorePublicJsonUseCase: PublishStorePublicJsonUseCase
  ) {}

  async exec(
    storeId: string,
    productId: string,
    photoUrl: string
  ): Promise<Product> {
    const product = await this.productRepository.findById(storeId, productId);

    if (!product) {
      throw new NotFoundError("Produto");
    }

    product.photoUrl = photoUrl;

    const updatedProduct = await this.productRepository.update(product);
    await this.publishStorePublicJsonUseCase.exec(storeId);

    return updatedProduct;
  }
}
