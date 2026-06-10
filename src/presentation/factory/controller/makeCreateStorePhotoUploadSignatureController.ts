import { AuthMiddleware } from "../../middleware/AuthMiddleware";
import { makeTokenService } from "../service/makeTokenService";
import { makeCreateStorePhotoUploadSignatureUseCase } from "../use-case/createStorePhotoUploadSignatureUseCase";
import { CreateStorePhotoUploadSignatureController } from "../../controller/CreateStorePhotoUploadSignatureController";

export function makeCreateStorePhotoUploadSignatureController() {
  return new AuthMiddleware(
    new CreateStorePhotoUploadSignatureController(
      makeCreateStorePhotoUploadSignatureUseCase()
    ),
    makeTokenService()
  );
}
