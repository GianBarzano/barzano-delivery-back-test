import { AuthMiddleware } from "../../middleware/AuthMiddleware";
import { UpdateStorePhotoController } from "../../controller/UpdateStorePhotoController";
import { makeTokenService } from "../service/makeTokenService";
import { makeUpdateStorePhotoUseCase } from "../use-case/makeUpdateStorePhotoUseCase";

export function makeUpdateStorePhotoController() {
  return new AuthMiddleware(
    new UpdateStorePhotoController(makeUpdateStorePhotoUseCase()),
    makeTokenService()
  );
}
