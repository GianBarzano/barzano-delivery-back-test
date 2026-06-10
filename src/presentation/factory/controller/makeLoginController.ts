import { makeLoginUseCase } from "../use-case/makeLoginUseCase";
import { LoginController } from "../../controller/LoginController";

export function makeLoginController() {
  return new LoginController(makeLoginUseCase());
}
