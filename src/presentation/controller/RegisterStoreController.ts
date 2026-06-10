import { RegisterStoreUseCase } from "../../application/use-case/RegisterStoreUseCase";
import { StorePlan } from "../../domain/Store";
import { Controller } from "../protocol/Controller";
import { HttpRequest } from "../protocol/HttpRequest";
import { HttpResponse } from "../protocol/HttpResponse";

type RegisterStoreBody = {
  email: string;
  storeName: string;
  password: string;
  plan: StorePlan;
};

const allowedPlans: StorePlan[] = [
  "Cardápio no WhatsApp",
  "Gestão de Pedidos",
  "Pagamentos Online",
];

export class RegisterStoreController
  implements Controller<RegisterStoreBody>
{
  constructor(
    private readonly registerStoreUseCase: RegisterStoreUseCase
  ) {}

  async handle(
    request: HttpRequest<RegisterStoreBody>
  ): Promise<HttpResponse> {
    const { email, storeName, password, plan } = request.body ?? {};

    if (!email) {
      throw new Error("Campo obrigatório: email");
    }

    if (!storeName) {
      throw new Error("Campo obrigatório: storeName");
    }

    if (!password) {
      throw new Error("Campo obrigatório: password");
    }

    if (!plan) {
      throw new Error("Campo obrigatório: plan");
    }

    if (!allowedPlans.includes(plan)) {
      throw new Error("Plano inválido");
    }

    const response = await this.registerStoreUseCase.exec({
      email: email.trim(),
      storeName: storeName.trim(),
      password,
      plan,
    });

    return {
      statusCode: 200,
      body: response,
    };
  }
}
