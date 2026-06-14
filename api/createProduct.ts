import { adaptVercelRoute } from "../src/infrastructure/http/vercel/adaptVercelRoute";
import { makeCreateProductController } from "../src/presentation/factory/controller/makeCreateProductController";

export default adaptVercelRoute(
  makeCreateProductController(),
  ["post", "options"]
);
