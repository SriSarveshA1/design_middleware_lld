import { RequestDto } from "../../dtos/request/request";
import { ResponseDto } from "../../dtos/response/response";
import { IAuthService } from "../../services/interfaces/interfaces";
import { BaseMiddleWareError, InvalidAuthError } from "../errors/errors";
import { IErrorMiddleware, IMiddleware } from "../interfaces/Imiddleware";

export class AuthMiddleware implements IMiddleware {
  private readonly nextMiddleware: IMiddleware;
  private readonly authService: IAuthService;
  private readonly errorHandler: IErrorMiddleware;

  constructor(
    nextMiddleware: IMiddleware,
    authService: IAuthService,
    errorHandler: IErrorMiddleware
  ) {
    this.nextMiddleware = nextMiddleware;
    this.authService = authService;
    this.errorHandler = errorHandler;
  }

  handle(req: RequestDto, res: ResponseDto): void {
    try {
      // Authentication specific middleware logic
      const authHeader = req.headers?.authorization;
      const trimmedTokenValue = authHeader.trim();

      if (this.authService.validateToken(trimmedTokenValue)) {
        // If the token is valid then go to the next set of middleware or else
        this.nextMiddleware.handle(req, res);
      } else {
        throw new InvalidAuthError();
      }
    } catch (error) {
      this.errorHandler.handle(error as BaseMiddleWareError, req, res);
    }
  }
}
