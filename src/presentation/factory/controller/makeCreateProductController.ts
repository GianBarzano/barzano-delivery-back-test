import { CreateProductController } from "../../controller/CreateProductController";
import { AuthMiddleware } from "../../middleware/AuthMiddleware";
import { makeTokenService } from "../service/makeTokenService";
import { makeCreateProductUseCase } from "../use-case/makeCreateProductUseCase";

export function makeCreateProductController() {
  return new AuthMiddleware(
    new CreateProductController(makeCreateProductUseCase()),
    makeTokenService()
  );
}
