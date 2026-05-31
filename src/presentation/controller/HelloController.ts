import { HelloUseCase } from "../../application/use-case/HelloUseCase";
import { Controller } from "../protocol/Controller";
import { HttpRequest } from "../protocol/HttpRequest";
import { HttpResponse } from "../protocol/HttpResponse";

export class HelloController implements Controller {
  constructor(
    private readonly helloUseCase: HelloUseCase,
  ) {}

  async handle(
    request: HttpRequest,
  ): Promise<HttpResponse> {
    const result = this.helloUseCase.execute();

    return {
      statusCode: 200,
      body: result,
    };
  }
}