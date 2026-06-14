import { Controller } from "../../../presentation/protocol/Controller";
import { VercelRequest, VercelResponse } from "@vercel/node";

type FunctionMethods = "get" | "post" | "put" | "patch" | "delete" | "options";

export function adaptVercelRoute(
  controller: Controller,
  methods: FunctionMethods[]
) {
  return async (req: VercelRequest, res: VercelResponse) => {
		if (!methods.includes[req.method?.toLowerCase()]) {
			return res.status(404).json({ message: 'API não encontrada' });
		}

    const response = await controller.handle({
      body: req.body,
      params: req.query as any,
      query: req.query,
      headers: req.headers,
    });

    return res.status(response.statusCode).json(response.body);
  };
}
