import { ErrorResponse } from "../types/types";

export class BaseMiddleWareError extends Error{
    errCode:string;
    details?:Record<string,unknown>;
    constructor(message:string,errCode:string,details?:Record<string,unknown>){
        super(message);
        this.errCode = errCode;
        this.details = details;
    }

    serialize():ErrorResponse{
        return {
            message:this.message,
            errCode:this.errCode,
            details:this.details
        };
    }
}

export class InvalidAuthError extends BaseMiddleWareError{
    constructor(details?:Record<string,unknown>){
        super("Invalid auth attempt","INVALID_AUTH",details)
    }
}