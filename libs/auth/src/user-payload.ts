export class UserPayload {
  userId: string;
  uniqueId: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  profileImg?: string | null;
  street?: string | null;
  postCode?: string | null;
  country?: string | null;
  city?: string | null;
  isVerified: boolean;
  isActive: boolean;
  sub: string;

  constructor(partial?: Partial<UserPayload>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }
}
