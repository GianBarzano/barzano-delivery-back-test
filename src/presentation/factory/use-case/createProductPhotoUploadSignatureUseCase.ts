import { CreateProductPhotoUploadSignatureUseCase } from "../../../application/use-case/CreateProductPhotoUploadSignatureUseCase";
import { makeProductRepository } from "../repository/makeProductRepository";
import { makeStoreRepository } from "../repository/makeStoreRepository";
import { makeSignedUploadSignatureService } from "../service/makeSignedUploadSignatureService";

export function makeCreateProductPhotoUploadSignatureUseCase() {
  return new CreateProductPhotoUploadSignatureUseCase(
    makeStoreRepository(),
    makeProductRepository(),
    makeSignedUploadSignatureService()
  );
}
