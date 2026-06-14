import { adaptVercelRoute } from "../src/infrastructure/http/vercel/adaptVercelRoute";
import { makeFindStoreController } from "../src/presentation/factory/controller/makeFindStoreController";

export default adaptVercelRoute(
  makeFindStoreController(),
  ["get", "options"]
);
