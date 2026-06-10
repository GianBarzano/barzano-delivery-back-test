import { AuthMiddleware } from "../../middleware/AuthMiddleware";
import { UpdateProductPhotoController } from "../../controller/UpdateProductPhotoController";
import { makeTokenService } from "../service/makeTokenService";
import { makeUpdateProductPhotoUseCase } from "../use-case/makeUpdateProductPhotoUseCase";

export function makeUpdateProductPhotoController() {
  return new AuthMiddleware(
    new UpdateProductPhotoController(makeUpdateProductPhotoUseCase()),
    makeTokenService()
  );
}
