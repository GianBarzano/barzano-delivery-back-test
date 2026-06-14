import { adaptVercelRoute } from "../src/infrastructure/http/vercel/adaptVercelRoute";
import { makeFindCatalogController } from "../src/presentation/factory/controller/makeFindCatalogController";

export default adaptVercelRoute(
  makeFindCatalogController(),
  ["get", "options"]
);
