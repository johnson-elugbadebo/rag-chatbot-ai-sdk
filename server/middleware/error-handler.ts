//  Import Status Codes package
import { StatusCodes } from 'http-status-codes';
import { Request, Response, NextFunction } from 'express';
import { type CustomError } from '../utils/tools';

function errorHandlerMiddleware(err: CustomError, req: Request, res: Response, next: NextFunction) {
  console.error('ERROR DETAILS:', {
    name: err.name,
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
  });

  const defaultError = {
    statusCode: err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR, // 500
    message: err.message || 'Something went wrong, try again later',
    field: null,
    code: null,
  };

  res.status(defaultError.statusCode).json({
    message: defaultError.message,
    field: defaultError.field,
    code: defaultError.code,
  });
}

export default errorHandlerMiddleware;
