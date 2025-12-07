import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  InternalServerErrorException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';

export class ExceptionUtils {
 public static notFoundException(message: string): never {
    throw new NotFoundException(message);
  }

 public static badRequestException(message: string): never {
    throw new BadRequestException(message);
  }

 public static unauthorizedException(message: string): never {
    throw new UnauthorizedException(message);
  }

 public static forbiddenException(message: string): never {
    throw new ForbiddenException(message);
  }

 public static conflictException(message: string): never {
    throw new ConflictException(message);
  }

 public static internalServerErrorException(message: string): never {
    throw new InternalServerErrorException(message);
  }
}
