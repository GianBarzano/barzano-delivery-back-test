import { adaptVercelRoute } from "../src/infrastructure/http/vercel/adaptVercelRoute";
import { makeUpdateStoreController } from "../src/presentation/factory/controller/makeUpdateStoreController";

export default adaptVercelRoute(
  makeUpdateStoreController(),
  ["patch", "options"]
);
