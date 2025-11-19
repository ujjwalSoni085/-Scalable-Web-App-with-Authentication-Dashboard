import { NextFunction, Request, Response } from 'express';
import { CelebrateError } from 'celebrate';
interface ErrorWithStatus extends Error {
    statusCode?: number;
    details?: unknown;
}
declare const errorHandler: (err: ErrorWithStatus | CelebrateError, _req: Request, res: Response, _next: NextFunction) => Response<any, Record<string, any>>;
export default errorHandler;
//# sourceMappingURL=errorHandler.d.ts.map