import { CreateProductGroupController } from "../../controller/CreateProductGroupController";
import { AuthMiddleware } from "../../middleware/AuthMiddleware";
import { makeTokenService } from "../service/makeTokenService";
import { makeCreateProductGroupUseCase } from "../use-case/makeCreateProductGroupUseCase";

export function makeCreateProductGroupController() {
  return new AuthMiddleware(
    new CreateProductGroupController(makeCreateProductGroupUseCase()),
    makeTokenService()
  );
}
