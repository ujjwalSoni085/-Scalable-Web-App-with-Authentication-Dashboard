import { NextFunction, Request, Response } from 'express';
import { CelebrateError, isCelebrateError } from 'celebrate';
import logger from '../utils/logger';
import ApiError from '../utils/apiError';

interface ErrorWithStatus extends Error {
  statusCode?: number;
  details?: unknown;
}

const errorHandler = (
  err: ErrorWithStatus | CelebrateError,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  void _next;
  if (isCelebrateError(err)) {
    const validation = Array.from(err.details.entries()).map(([segment, detail]) => ({
      segment,
      message: detail.message,
    }));

    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: validation,
    });
  }

  const statusCode = err instanceof ApiError ? err.statusCode : (err.statusCode ?? 500);
  const message = err.message ?? 'Something went wrong. Please try again later.';

  if (statusCode >= 500) {
    logger.error('Server Error:', err);
  }

  const response: Record<string, unknown> = {
    success: false,
    message,
  };

  if (err.details) {
    response.details = err.details;
  }

  return res.status(statusCode).json(response);
};

export default errorHandler;
