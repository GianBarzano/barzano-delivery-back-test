import { CreateStorePhotoUploadSignatureUseCase } from "../../../application/use-case/CreateStorePhotoUploadSignatureUseCase";
import { makeStoreRepository } from "../repository/makeStoreRepository";
import { makeSignedUploadSignatureService } from "../service/makeSignedUploadSignatureService";

export function makeCreateStorePhotoUploadSignatureUseCase() {
  return new CreateStorePhotoUploadSignatureUseCase(
    makeStoreRepository(),
    makeSignedUploadSignatureService()
  );
}
