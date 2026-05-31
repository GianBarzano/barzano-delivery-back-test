import { GreetUseCase } from "../../application/use-case/GreetUseCase";
import { GreetController } from "../controller/GreetController";

export function makeGreetController() {
  const useCase = new GreetUseCase();

  return new GreetController(useCase);
}