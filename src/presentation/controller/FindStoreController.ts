import { FindStoreUseCase } from "../../application/use-case/FindStoreUseCase";
import { Controller } from "../protocol/Controller";
import { HttpRequest } from "../protocol/HttpRequest";
import { HttpResponse } from "../protocol/HttpResponse";

export class FindStoreController implements Controller {
  constructor(
    private readonly findStoreUseCase: FindStoreUseCase
  ) {}

  async handle(
    request: HttpRequest
  ): Promise<HttpResponse> {
    const storeId = request.user?.storeId;

    if (!storeId) {
      throw new Error("Usuário não autenticado");
    }

    const store = await this.findStoreUseCase.exec(storeId);

    return {
      statusCode: 200,
      body: store,
    };
  }
}
