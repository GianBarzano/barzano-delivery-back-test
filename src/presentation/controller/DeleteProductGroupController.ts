import { DeleteProductGroupUseCase } from "../../application/use-case/DeleteProductGroupUseCase";
import { Controller } from "../protocol/Controller";
import { HttpRequest } from "../protocol/HttpRequest";
import { HttpResponse } from "../protocol/HttpResponse";

export class DeleteProductGroupController implements Controller {
  constructor(
    private readonly deleteProductGroupUseCase: DeleteProductGroupUseCase
  ) {}

  async handle(
    request: HttpRequest<unknown, unknown, { productGroupId?: string }>
  ): Promise<HttpResponse> {
    const productGroupId = request.query?.productGroupId;
    const storeId = request.user?.storeId;

    if (!storeId) {
      throw new Error("Usuário não autenticado");
    }

    if (!productGroupId) {
      throw new Error("Campo obrigatório: productGroupId");
    }

    const productGroup = await this.deleteProductGroupUseCase.exec(
      storeId,
      productGroupId
    );

    return {
      statusCode: 200,
      body: productGroup,
    };
  }
}
