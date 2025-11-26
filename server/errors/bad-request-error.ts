//  Import Status Codes package
import { StatusCodes } from 'http-status-codes';

class BadRequestError extends Error {
  statusCode: number;

  constructor(message: string) {
    super(message);
    this.name = 'BadRequestError';
    this.statusCode = StatusCodes.BAD_REQUEST; // 400
  }
}

export default BadRequestError;
