import { SignedUploadSignatureDto } from "../dto/SignedUploadSignatureDto";
import { NotFoundError } from "../error/NotFoundError";
import { ProductRepository } from "../repository/ProductRepository";
import { StoreRepository } from "../repository/StoreRepository";
import { SignedUploadSignatureService } from "../service/SignedUploadSignatureService";

export class CreateProductPhotoUploadSignatureUseCase {
  constructor(
    private readonly storeRepository: StoreRepository,
    private readonly productRepository: ProductRepository,
    private readonly signedUploadSignatureService: SignedUploadSignatureService
  ) {}

  async exec(
    storeId: string,
    productId: string
  ): Promise<SignedUploadSignatureDto> {
    const [store, product] = await Promise.all([
      this.storeRepository.findById(storeId),
      this.productRepository.findById(storeId, productId),
    ]);

    if (!store) {
      throw new NotFoundError("Loja");
    }

    if (!product) {
      throw new NotFoundError("Produto");
    }

    return this.signedUploadSignatureService.createUploadSignature({
      publicId: `stores/${store.slug}/products/${product.id}/image`,
      assetFolder: `stores/${store.slug}/products/${product.id}`,
    });
  }
}
