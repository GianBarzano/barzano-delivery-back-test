import { DeleteProductGroupController } from "../../controller/DeleteProductGroupController";
import { AuthMiddleware } from "../../middleware/AuthMiddleware";
import { makeTokenService } from "../service/makeTokenService";
import { makeDeleteProductGroupUseCase } from "../use-case/makeDeleteProductGroupUseCase";

export function makeDeleteProductGroupController() {
  return new AuthMiddleware(
    new DeleteProductGroupController(makeDeleteProductGroupUseCase()),
    makeTokenService()
  );
}
