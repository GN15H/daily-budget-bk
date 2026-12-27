declare global {
  namespace Express {
    interface UserIdentity {
      sub: string;
      name: string;
      email: string;
    }

    interface Request {
      user?: UserIdentity;
    }
  }
}
export {};
