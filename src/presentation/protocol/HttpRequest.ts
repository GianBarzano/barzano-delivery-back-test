import { TokenUserDto } from "../../application/dto/TokenUserDto";

export interface HttpRequest<
  TBody = unknown,
  TParams = unknown,
  TQuery = unknown,
> {
  body?: TBody;
  params?: TParams;
  query?: TQuery;
  headers?: Record<string, string | string[] | undefined>;
	user?: TokenUserDto
}