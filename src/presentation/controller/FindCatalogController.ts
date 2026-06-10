import { FindCatalogUseCase } from "../../application/use-case/FindCatalogUseCase";
import { Controller } from "../protocol/Controller";
import { HttpRequest } from "../protocol/HttpRequest";
import { HttpResponse } from "../protocol/HttpResponse";

export class FindCatalogController implements Controller {
  constructor(
    private readonly findCatalogUseCase: FindCatalogUseCase
  ) {}

  async handle(
    request: HttpRequest
  ): Promise<HttpResponse> {
    const storeId = request.user?.storeId;

    if (!storeId) {
      throw new Error("Usuário não autenticado");
    }

    const catalog = await this.findCatalogUseCase.exec(storeId);

    return {
      statusCode: 200,
      body: catalog,
    };
  }
}
