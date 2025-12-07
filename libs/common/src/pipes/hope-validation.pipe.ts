import {
  BadRequestException,
  Injectable,
  Optional,
  ValidationPipe,
} from '@nestjs/common';
import { ValidationError } from 'class-validator';

import type { ValidationPipeOptions } from '@nestjs/common';

@Injectable()
export class HopeValidationPipe extends ValidationPipe {
  constructor(@Optional() options?: ValidationPipeOptions) {
    options = options || {};
    super({
      transform: true,
      whitelist: true,
      transformOptions: {
        exposeDefaultValues: true,
      },
      ...options,
      exceptionFactory: (errors) => this.buildError(errors),
    });
  }

  private buildError(errors: ValidationError[]) {
    const properties = errors.map((x) => x.property).toString();
    let message: string;
    if (properties === 'validatePropertyOrUserId') {
      message = 'Both propertyId and userId cannot be used at the same time.';
    } else if (properties === 'validateExtensionOrUserId') {
      message =
        'Either extensionId or userId must be provided, but not both. At least one is required';
    } else if (properties === '_validateAssignedByOrToOnly') {
      message =
        'Provide either assignedByStaffId or assignedToStaffId — not both.';
    } else if (properties === 'validateAssignedGroup') {
      message =
        'Either provide all of assignedById, assignedByName, assignedToId, assignedToName or leave them all empty.';
    } else if (properties === 'validateRelations') {
      message =
        'startDate and endDate must either both be provided or both be empty; locationType and locationIds must either both be provided or both be empty.';
    } else if (properties === 'startEndDateValidation') {
      message =
        'startDate and endDate must either both be provided or both be empty.';
    } else if (properties === 'validateGuestTypeIdOrUserId') {
      message = 'Both guestTypeId and userId cannot be used at the same time.';
    } else if (properties === 'validateDateRelations') {
      message =
        'checkInDate and checkOutDate must either both be provided or both be empty.';
    } else if (properties === 'validatePropertyQuery') {
      message =
        'checkInDate and checkOutDate must either both be provided or both be empty; locationType and locationIds must either both be provided or both be empty.';
    } else if (properties === 'validatePropertyDetailsQuery') {
      message =
        'includeRoomCategory must be true when includeTotalRoom or includePriceRange is true.';
    } else {
      message = `Required properties ${properties} missing or invalid`;
    }
    return new BadRequestException(message);
  }
}
