import { GreetUseCase } from "../../application/use-case/GreetUseCase";
import { Controller } from "../protocol/Controller";
import { HttpRequest } from "../protocol/HttpRequest";
import { HttpResponse } from "../protocol/HttpResponse";

export class GreetController implements Controller<{name: string}> {
  constructor(
    private readonly greetUseCase: GreetUseCase,
  ) {}

  async handle(
    request: HttpRequest<{name: string}>,
  ): Promise<HttpResponse> {
		if (!request.body?.name){
			throw new Error('Campo obrigatório: nome');
		}
    const result = this.greetUseCase.execute(request.body.name);

    return {
      statusCode: 200,
      body: result,
    };
  }
}