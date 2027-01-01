export interface UserProfileReaderPort {
  findBySub(
    sub: string,
  ): Promise<{ sub: string; name?: string; email?: string }>;
  findBySubs(
    subs: string[],
  ): Promise<{ sub: string; name?: string; email?: string }[]>;
}
