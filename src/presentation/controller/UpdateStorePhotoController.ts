import { UpdateStorePhotoUseCase } from "../../application/use-case/UpdateStorePhotoUseCase";
import { Controller } from "../protocol/Controller";
import { HttpRequest } from "../protocol/HttpRequest";
import { HttpResponse } from "../protocol/HttpResponse";

type UpdateStorePhotoBody = {
  photoUrl: string;
};

export class UpdateStorePhotoController
  implements Controller<UpdateStorePhotoBody>
{
  constructor(
    private readonly updateStorePhotoUseCase: UpdateStorePhotoUseCase
  ) {}

  async handle(
    request: HttpRequest<UpdateStorePhotoBody>
  ): Promise<HttpResponse> {
    const storeId = request.user?.storeId;
    const photoUrl = request.body?.photoUrl;

    if (!storeId) {
      throw new Error("Usuário não autenticado");
    }

    if (!photoUrl) {
      throw new Error("Campo obrigatório: photoUrl");
    }

    const store = await this.updateStorePhotoUseCase.exec(storeId, photoUrl);

    return {
      statusCode: 200,
      body: store,
    };
  }
}
