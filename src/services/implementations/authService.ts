import { IAuthService } from "../interfaces/interfaces";

export class AuthService implements IAuthService {
  constructor() {}

  validateToken(token: string): boolean {
    // We check if the given token is valid using some external library.
    // sample check
    if (token.length >= 20) {
      return true;
    }
    return false;
  }
}
