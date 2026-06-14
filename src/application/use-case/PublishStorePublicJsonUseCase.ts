import { PublicStoreJsonDto } from "../dto/PublicStoreJsonDto";
import { NotFoundError } from "../error/NotFoundError";
import { ProductGroupRepository } from "../repository/ProductGroupRepository";
import { ProductRepository } from "../repository/ProductRepository";
import { StoreRepository } from "../repository/StoreRepository";
import { StorageService } from "../service/StorageService";

export class PublishStorePublicJsonUseCase {
  constructor(
    private readonly storeRepository: StoreRepository,
    private readonly productGroupRepository: ProductGroupRepository,
    private readonly productRepository: ProductRepository,
    private readonly storageService: StorageService
  ) {}

  async exec(storeId: string): Promise<PublicStoreJsonDto> {
    const store = await this.storeRepository.findById(storeId);

    if (!store) {
      throw new NotFoundError("Loja");
    }

    const [groups, products] = await Promise.all([
      this.productGroupRepository.findAll(storeId),
      this.productRepository.findAll(storeId),
    ]);

    const payload: PublicStoreJsonDto = {
      store: {
        id: store.id,
        slug: store.slug,
        name: store.name,
        phone: store.phone,
        address: store.address,
        lat: store.lat,
        lng: store.lng,
        photoUrl: store.photoUrl,
      },
      groups: [...groups]
        .sort((a, b) => a.order - b.order)
        .map((group) => ({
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

    await this.storageService.savePublic(
      `stores/${store.slug}/public.json`,
      JSON.stringify(payload, null, 2)
    );

    return payload;
  }
}
