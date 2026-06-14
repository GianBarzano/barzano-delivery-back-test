import { adaptVercelRoute } from "../src/infrastructure/http/vercel/adaptVercelRoute";
import { makeUpdateProductController } from "../src/presentation/factory/controller/makeUpdateProductController";

export default adaptVercelRoute(
  makeUpdateProductController(),
  ["patch", "options"]
);
