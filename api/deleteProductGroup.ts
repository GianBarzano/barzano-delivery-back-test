import { adaptVercelRoute } from "../src/infrastructure/http/vercel/adaptVercelRoute";
import { makeDeleteProductGroupController } from "../src/presentation/factory/controller/makeDeleteProductGroupController";

export default adaptVercelRoute(
  makeDeleteProductGroupController(),
  ["delete", "options"]
);
