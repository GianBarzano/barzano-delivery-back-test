import { AuthMiddleware } from "../../middleware/AuthMiddleware";
import { makeTokenService } from "../service/makeTokenService";
import { makeCreateProductPhotoUploadSignatureUseCase } from "../use-case/createProductPhotoUploadSignatureUseCase";
import { CreateProductPhotoUploadSignatureController } from "../../controller/CreateProductPhotoUploadSignatureController";

export function makeCreateProductPhotoUploadSignatureController() {
  return new AuthMiddleware(
    new CreateProductPhotoUploadSignatureController(
      makeCreateProductPhotoUploadSignatureUseCase()
    ),
    makeTokenService()
  );
}
