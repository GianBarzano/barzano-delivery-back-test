import { SignedUploadSignatureDto } from "../dto/SignedUploadSignatureDto";
import { NotFoundError } from "../error/NotFoundError";
import { StoreRepository } from "../repository/StoreRepository";
import { SignedUploadSignatureService } from "../service/SignedUploadSignatureService";

export class CreateStorePhotoUploadSignatureUseCase {
  constructor(
    private readonly storeRepository: StoreRepository,
    private readonly signedUploadSignatureService: SignedUploadSignatureService
  ) {}

  async exec(storeId: string): Promise<SignedUploadSignatureDto> {
    const store = await this.storeRepository.findById(storeId);

    if (!store) {
      throw new NotFoundError("Loja");
    }

    return this.signedUploadSignatureService.createUploadSignature({
      publicId: `stores/${store.slug}/store/image`,
      assetFolder: `stores/${store.slug}/store`,
    });
  }
}
