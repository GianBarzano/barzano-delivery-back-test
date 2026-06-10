import { AuthMiddleware } from "../../middleware/AuthMiddleware";
import { FindStoreController } from "../../controller/FindStoreController";
import { makeTokenService } from "../service/makeTokenService";
import { makeFindStoreUseCase } from "../use-case/makeFindStoreUseCase";

export function makeFindStoreController() {
  return new AuthMiddleware(
    new FindStoreController(makeFindStoreUseCase()),
    makeTokenService()
  );
}
