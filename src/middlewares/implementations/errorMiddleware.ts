import { RequestDto } from "../../dtos/request/request";
import { ResponseDto } from "../../dtos/response/response";
import { BaseMiddleWareError } from "../errors/errors";
import { IErrorMiddleware } from "../interfaces/Imiddleware";
import { ErrorResponse } from "../types/types";

export class ErrorMiddleware implements IErrorMiddleware {
  constructor() {}

  handle(error: unknown, req: RequestDto, res: ResponseDto): ErrorResponse {
    if (error instanceof BaseMiddleWareError) {
      return error.serialize();
    }

    // Needs to be handled by the global middleware
    throw error;
  }
}
