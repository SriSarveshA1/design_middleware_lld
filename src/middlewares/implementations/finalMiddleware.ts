import { RequestDto } from "../../dtos/request/request";
import { ResponseDto } from "../../dtos/response/response";
import { BaseMiddleWareError } from "../errors/errors";
import { IErrorMiddleware, IMiddleware } from "../interfaces/Imiddleware";

export class FinalMiddleware implements IMiddleware {
  private readonly errorHandler: IErrorMiddleware;

  constructor(errorHandler: IErrorMiddleware) {
    this.errorHandler = errorHandler;
  }

  handle(req: RequestDto, res: ResponseDto): void {
    try {
      // We don't move to the next handler
      console.log("Reached the final middleware");
    } catch (error) {
      this.errorHandler.handle(error as BaseMiddleWareError, req, res);
    }
  }
}
