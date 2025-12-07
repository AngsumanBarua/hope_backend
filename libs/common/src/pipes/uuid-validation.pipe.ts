import type { ParseUUIDPipeOptions } from '@nestjs/common';
import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  Optional,
  PipeTransform,
} from '@nestjs/common';
import { isUUID } from 'class-validator';

@Injectable()
export class UuidValidationPipe implements PipeTransform<string> {
  private readonly version: '3' | '4' | '5' | '7' | undefined;

  constructor(@Optional() options?: ParseUUIDPipeOptions) {
    options = options || {};
    const { version } = options;
    this.version = version;
  }

  async transform(value: string, metadata: ArgumentMetadata): Promise<string> {
    if (!isUUID(value, this.version)) {
      const message = `Required property ${metadata.data} = ${value} is not UUID type`;
      throw new BadRequestException(message);
    }
    return value;
  }
}
