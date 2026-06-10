import { UpdateProductGroupUseCase } from "../../application/use-case/UpdateProductGroupUseCase";
import { Controller } from "../protocol/Controller";
import { HttpRequest } from "../protocol/HttpRequest";
import { HttpResponse } from "../protocol/HttpResponse";

export class UpdateProductGroupController implements Controller {
  constructor(
    private readonly updateProductGroupUseCase: UpdateProductGroupUseCase
  ) {}

  async handle(
    request: HttpRequest<{ name: string }, unknown, { productGroupId?: string }>
  ): Promise<HttpResponse> {
    const { name } = request.body ?? {};
    const productGroupId = request.query?.productGroupId;
    const storeId = request.user?.storeId;

    if (!storeId) {
      throw new Error("Usuário não autenticado");
    }

    if (!productGroupId) {
      throw new Error("Campo obrigatório: productGroupId");
    }

    if (!name) {
      throw new Error("Campo obrigatório: name");
    }

    const productGroup = await this.updateProductGroupUseCase.exec(
      storeId,
      productGroupId,
      name
    );

    return {
      statusCode: 200,
      body: productGroup,
    };
  }
}
