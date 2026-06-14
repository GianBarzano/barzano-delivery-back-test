import { adaptVercelRoute } from "../src/infrastructure/http/vercel/adaptVercelRoute";
import { makeRegisterStoreController } from "../src/presentation/factory/controller/makeRegisterStoreController";

export default adaptVercelRoute(
  makeRegisterStoreController(),
  ["post", "options"]
);
