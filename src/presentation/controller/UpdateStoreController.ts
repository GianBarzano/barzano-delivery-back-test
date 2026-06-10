import { UpdateStoreInput, UpdateStoreUseCase } from "../../application/use-case/UpdateStoreUseCase";
import { Controller } from "../protocol/Controller";
import { HttpRequest } from "../protocol/HttpRequest";
import { HttpResponse } from "../protocol/HttpResponse";

export class UpdateStoreController implements Controller<UpdateStoreInput> {
  constructor(
    private readonly updateStoreUseCase: UpdateStoreUseCase
  ) {}

  async handle(
    request: HttpRequest<UpdateStoreInput>
  ): Promise<HttpResponse> {
    const storeId = request.user?.storeId;
    const { name, phone, slug, address, lat, lng, photoUrl } = request.body ?? {};

    if (!storeId) {
      throw new Error("Usuário não autenticado");
    }

    if (
      !name &&
      !phone &&
      !slug &&
      !address &&
      typeof lat !== "number" &&
      typeof lng !== "number" &&
      !photoUrl
    ) {
      throw new Error("Informe ao menos um campo para atualizar");
    }

    const store = await this.updateStoreUseCase.exec(storeId, {
      name,
      phone,
      slug,
      address,
      lat,
      lng,
      photoUrl,
    });

    return {
      statusCode: 200,
      body: store,
    };
  }
}
