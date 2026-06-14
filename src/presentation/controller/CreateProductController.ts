import { CreateProductUseCase } from "../../application/use-case/CreateProductUseCase";
import { ProductOptionGroup } from "../../domain/Product";
import { Controller } from "../protocol/Controller";
import { HttpRequest } from "../protocol/HttpRequest";
import { HttpResponse } from "../protocol/HttpResponse";

type CreateProductBody = {
  productGroupId: string;
  name: string;
  price?: number;
  photoUrl?: string;
  description?: string;
  available?: boolean;
  optionGroups?: ProductOptionGroup[];
};

export class CreateProductController implements Controller {
  constructor(
    private readonly createProductUseCase: CreateProductUseCase
  ) {}

  async handle(
    request: HttpRequest<
      CreateProductBody,
      unknown,
      unknown
    >
  ): Promise<HttpResponse> {
    const {
      productGroupId,
      name,
      price,
      photoUrl,
      description,
      available,
      optionGroups,
    } = request.body ?? {};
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
      photoUrl,
      description,
      available,
      optionGroups
    );

    return {
      statusCode: 200,
      body: product,
    };
  }
}
