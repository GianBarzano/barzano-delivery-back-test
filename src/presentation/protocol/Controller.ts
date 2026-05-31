import { HttpRequest } from "./HttpRequest";
import { HttpResponse } from "./HttpResponse";

export interface Controller<
  TRequest = unknown,
  TResponse = unknown,
> {
  handle(
    request: HttpRequest<TRequest>,
  ): Promise<HttpResponse<TResponse>>
    | HttpResponse<TResponse>;
}