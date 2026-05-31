import { HelloUseCase } from "../../application/use-case/HelloUseCase";
import { HelloController } from "../controller/HelloController";

export function makeHelloController() {
  const useCase = new HelloUseCase();

  return new HelloController(useCase);
}