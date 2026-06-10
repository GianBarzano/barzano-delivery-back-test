import { Product } from "../../domain/Product";
import { NotFoundError } from "../error/NotFoundError";
import { ProductRepository } from "../repository/ProductRepository";

export class FindProductUseCase {
  constructor(
    private readonly productRepository: ProductRepository
  ) {}

  async exec(storeId: string, productId: string): Promise<Product> {
    const product = await this.productRepository.findById(storeId, productId);

    if (!product) {
      throw new NotFoundError("Produto");
    }

    return product;
  }
}
