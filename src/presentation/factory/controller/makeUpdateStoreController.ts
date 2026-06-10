import { AuthMiddleware } from "../../middleware/AuthMiddleware";
import { UpdateStoreController } from "../../controller/UpdateStoreController";
import { makeTokenService } from "../service/makeTokenService";
import { makeUpdateStoreUseCase } from "../use-case/makeUpdateStoreUseCase";

export function makeUpdateStoreController() {
  return new AuthMiddleware(
    new UpdateStoreController(makeUpdateStoreUseCase()),
    makeTokenService()
  );
}
