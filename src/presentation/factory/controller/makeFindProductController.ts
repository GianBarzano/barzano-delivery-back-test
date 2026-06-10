import { FindProductController } from "../../controller/FindProductController";
import { AuthMiddleware } from "../../middleware/AuthMiddleware";
import { makeTokenService } from "../service/makeTokenService";
import { makeFindProductUseCase } from "../use-case/makeFindProductUseCase";

export function makeFindProductController() {
  return new AuthMiddleware(
    new FindProductController(makeFindProductUseCase()),
    makeTokenService()
  );
}
