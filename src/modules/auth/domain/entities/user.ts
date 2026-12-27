interface UserProps {
  sub: string;
  name: string;
  email: string;
}
export class User {
  sub: string;
  name: string;
  email: string;
  constructor({ sub, name, email }: UserProps) {
    this.sub = sub;
    this.name = name;
    this.email = email;
  }
}
