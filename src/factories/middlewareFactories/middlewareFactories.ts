import { AuthMiddleware } from "../../middlewares/implementations/authMiddleware";
import { ErrorMiddleware } from "../../middlewares/implementations/errorMiddleware";
import { FinalMiddleware } from "../../middlewares/implementations/finalMiddleware";
import { ReqResLoggerMiddleware } from "../../middlewares/implementations/reqResLoggMiddleware";
import { AuthService } from "../../services/implementations/authService";

export class MiddlewareFactory {
  static createReqResMiddleware(): ReqResLoggerMiddleware {
    return new ReqResLoggerMiddleware(
      new FinalMiddleware(new ErrorMiddleware()),
      new ErrorMiddleware()
    );
  }
  static createAuthMiddleware(): AuthMiddleware {
    return new AuthMiddleware(
      MiddlewareFactory.createReqResMiddleware(),
      new AuthService(),
      new ErrorMiddleware()
    );
  }
}
