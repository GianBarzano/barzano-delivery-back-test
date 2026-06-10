import { AuthMiddleware } from "../../middleware/AuthMiddleware";
import { FindCatalogController } from "../../controller/FindCatalogController";
import { makeTokenService } from "../service/makeTokenService";
import { makeFindCatalogUseCase } from "../use-case/makeFindCatalogUseCase";

export function makeFindCatalogController() {
  return new AuthMiddleware(
    new FindCatalogController(makeFindCatalogUseCase()),
    makeTokenService()
  );
}
