import { Injectable } from '@nestjs/common';
import { randomStringGenerator } from '@nestjs/common/utils/random-string-generator.util';
import { isEmpty } from '@nestjs/common/utils/shared.utils';
import { JwtService, JwtSignOptions, JwtVerifyOptions } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  private adminUsers = [
    { user: 'admin', password: 'admin' },
    { user: 'shohay', password: 'bmqa@shohay' },
  ];
  constructor(private readonly jwtService: JwtService) {}

  public sign(payload: any, options?: JwtSignOptions) {
    return this.jwtService.signAsync(payload, {
      jwtid: randomStringGenerator(),
      ...options,
    });
  }

  public verify(token: string, options?: JwtVerifyOptions) {
    return this.jwtService.verifyAsync(token, options);
  }

  public decode(token: string) {
    return this.jwtService.decode(token);
  }

  public verifyAdmin(user: string, password: string): boolean {
    const existedUser = isEmpty(this.adminUsers)
      ? this.adminUsers
      : (this.adminUsers as Array<any>).find((x) => x.user === user);

    return existedUser && existedUser.password === password;
  }
}
