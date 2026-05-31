export interface HttpResponse<TData = unknown> {
  statusCode: number;
  body: TData;
}