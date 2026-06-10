import { UpdateProductGroupController } from "../../controller/UpdateProductGroupController";
import { AuthMiddleware } from "../../middleware/AuthMiddleware";
import { makeTokenService } from "../service/makeTokenService";
import { makeUpdateProductGroupUseCase } from "../use-case/makeUpdateProductGroupUseCase";

export function makeUpdateProductGroupController() {
  return new AuthMiddleware(
    new UpdateProductGroupController(makeUpdateProductGroupUseCase()),
    makeTokenService()
  );
}
