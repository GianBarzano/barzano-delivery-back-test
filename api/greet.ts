import { adaptVercelRoute } from "../src/infrastructure/http/vercel/adaptVercelRoute";
import { makeGreetController } from "../src/presentation/factory/makeGreetController";

export default adaptVercelRoute(
  makeGreetController(),
	'post'
);