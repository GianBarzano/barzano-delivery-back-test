import { UpdateProductController } from "../../controller/UpdateProductController";
import { AuthMiddleware } from "../../middleware/AuthMiddleware";
import { makeTokenService } from "../service/makeTokenService";
import { makeUpdateProductUseCase } from "../use-case/makeUpdateProductUseCase";

export function makeUpdateProductController() {
  return new AuthMiddleware(
    new UpdateProductController(makeUpdateProductUseCase()),
    makeTokenService()
  );
}
