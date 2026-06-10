import { CreateProductUseCase } from "../../application/use-case/CreateProductUseCase";
import { Controller } from "../protocol/Controller";
import { HttpRequest } from "../protocol/HttpRequest";
import { HttpResponse } from "../protocol/HttpResponse";

export class CreateProductController implements Controller {
  constructor(
    private readonly createProductUseCase: CreateProductUseCase
  ) {}

  async handle(
    request: HttpRequest<
      {
        productGroupId: string;
        name: string;
        price?: number;
        photoUrl?: string;
      },
      unknown,
      unknown
    >
  ): Promise<HttpResponse> {
    const { productGroupId, name, price, photoUrl } = request.body ?? {};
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

    const product = await this.createProductUseCase.exec(
      storeId,
      productGroupId,
      name,
      price,
      photoUrl
    );

    return {
      statusCode: 200,
      body: product,
    };
  }
}
