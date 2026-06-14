import { adaptVercelRoute } from "../src/infrastructure/http/vercel/adaptVercelRoute";
import { makeUpdateProductGroupController } from "../src/presentation/factory/controller/makeUpdateProductGroupController";

export default adaptVercelRoute(
  makeUpdateProductGroupController(),
  ["patch", "options"]
);
