import { adaptVercelRoute } from "../src/infrastructure/http/vercel/adaptVercelRoute";
import { makeDeleteProductController } from "../src/presentation/factory/controller/makeDeleteProductController";

export default adaptVercelRoute(
  makeDeleteProductController(),
  ["delete", "options"]
);
