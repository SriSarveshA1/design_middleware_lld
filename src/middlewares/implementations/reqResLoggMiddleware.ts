import { RequestDto } from "../../dtos/request/request";
import { ResponseDto } from "../../dtos/response/response";
import { BaseMiddleWareError } from "../errors/errors";
import { IErrorMiddleware, IMiddleware } from "../interfaces/Imiddleware";

export class ReqResLoggerMiddleware implements IMiddleware {
  private readonly nextMiddleware: IMiddleware;
  private readonly errorHandler: IErrorMiddleware;

  constructor(nextMiddleware: IMiddleware, errorHandler: IErrorMiddleware) {
    this.nextMiddleware = nextMiddleware;
    this.errorHandler = errorHandler;
  }

  handle(req: RequestDto, res: ResponseDto): void {
    try {
      console.log("Before the request processed");
      console.log("Request", req);
      console.log("Response", res);
      this.nextMiddleware.handle(req, res);
      console.log("After the response has been processed");
      console.log("Request", req);
      console.log("Response", res);
    } catch (error) {
      this.errorHandler.handle(error as BaseMiddleWareError, req, res);
    }
  }
}
