import { RegisterStoreController } from "../../controller/RegisterStoreController";
import { makeRegisterStoreUseCase } from "../use-case/makeRegisterStoreUseCase";

export function makeRegisterStoreController() {
  return new RegisterStoreController(makeRegisterStoreUseCase());
}
