import { NextFunction, Request, Response } from 'express';
declare const auth: (req: Request, res: Response, next: NextFunction) => void | Response<any, Record<string, any>>;
export default auth;
//# sourceMappingURL=auth.d.ts.map