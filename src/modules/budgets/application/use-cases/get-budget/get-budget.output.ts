export interface GetBudgetOutput {
  id: string;
  name: string;
  description: string;
  categories: { id: string; name: string; description: string }[];
}
