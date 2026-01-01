import { RequestDto } from "../../dtos/request/request";
import { ResponseDto } from "../../dtos/response/response";
import { BaseMiddleWareError } from "../errors/errors";
import { ErrorResponse } from "../types/types";

export interface IMiddleware {
  handle(req: RequestDto, res: ResponseDto): void;
}

export interface IErrorMiddleware {
  handle(error: unknown, req: RequestDto, res: ResponseDto): ErrorResponse;
}
