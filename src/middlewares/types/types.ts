export type ErrorResponse = {
    message:string,
    errCode: string,
    details?: Record<string,unknown>
}