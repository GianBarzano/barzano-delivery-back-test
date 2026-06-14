import { CatalogResponseDto } from "../dto/CatalogResponseDto";
import { ProductGroupRepository } from "../repository/ProductGroupRepository";
import { ProductRepository } from "../repository/ProductRepository";

export class FindCatalogUseCase {
  constructor(
    private readonly productGroupRepository: ProductGroupRepository,
    private readonly productRepository: ProductRepository
  ) {}

  async exec(storeId: string): Promise<CatalogResponseDto> {
    const [groups, products] = await Promise.all([
      this.productGroupRepository.findAll(storeId),
      this.productRepository.findAll(storeId),
    ]);

    return {
      groups: groups.map((group) => ({
        id: group.id,
        name: group.name,
        order: group.order,
        products: products
          .filter((product) => product.productGroupId === group.id)
          .sort((a, b) => a.order - b.order)
          .map((product) => ({
            id: product.id,
            productGroupId: product.productGroupId,
            name: product.name,
            price: product.price,
            order: product.order,
            photoUrl: product.photoUrl,
            description: product.description,
            available: product.available ?? true,
            optionGroups: product.optionGroups ?? [],
          })),
      })),
    };
  }
}
