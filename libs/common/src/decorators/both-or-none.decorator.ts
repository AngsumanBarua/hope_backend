import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ async: false })
export class BothOrNoneConstraint implements ValidatorConstraintInterface {
  validate(_: any, args: ValidationArguments) {
    const [prop1, prop2] = args.constraints;
    const obj = args.object as any;

    const p1 = obj[prop1];
    const p2 = obj[prop2];

    const bothEmpty =
      (p1 === null || p1 === undefined) && (p2 === null || p2 === undefined);

    const bothFilled =
      p1 !== null && p1 !== undefined && p2 !== null && p2 !== undefined;

    return bothEmpty || bothFilled;
  }

  defaultMessage(args: ValidationArguments) {
    const [prop1, prop2] = args.constraints;
    return `${prop1} and ${prop2} must either both be provided or both be null/empty.`;
  }
}

export function BothOrNone(
  property1: string,
  property2: string,
  validationOptions?: ValidationOptions,
) {
  return function (constructor: Function) {
    registerDecorator({
      target: constructor,
      propertyName: '',
      options: validationOptions,
      constraints: [property1, property2],
      validator: BothOrNoneConstraint,
    });
  };
}
