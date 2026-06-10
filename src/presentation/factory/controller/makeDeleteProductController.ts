import { DeleteProductController } from "../../controller/DeleteProductController";
import { AuthMiddleware } from "../../middleware/AuthMiddleware";
import { makeTokenService } from "../service/makeTokenService";
import { makeDeleteProductUseCase } from "../use-case/makeDeleteProductUseCase";

export function makeDeleteProductController() {
  return new AuthMiddleware(
    new DeleteProductController(makeDeleteProductUseCase()),
    makeTokenService()
  );
}
