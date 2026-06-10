import { Product } from "../../domain/Product";
import { NotFoundError } from "../error/NotFoundError";
import { ProductRepository } from "../repository/ProductRepository";

export class UpdateProductPhotoUseCase {
  constructor(
    private readonly productRepository: ProductRepository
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

    return this.productRepository.update(product);
  }
}
