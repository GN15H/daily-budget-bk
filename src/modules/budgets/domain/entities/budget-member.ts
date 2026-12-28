export type BudgetMemberRole = "OWNER" | "WRITER" | "READER";

interface BudgetMemberProps {
  sub: string;
  role: BudgetMemberRole;
}

export class BudgetMember {
  sub: string;
  role: BudgetMemberRole;
  constructor({ sub, role }: BudgetMemberProps) {
    this.sub = sub;
    this.role = role;
  }

  canWrite(): boolean {
    return this.role === "OWNER" || this.role === "WRITER";
  }

  isOwner(): boolean {
    return this.role === "OWNER";
  }
}
