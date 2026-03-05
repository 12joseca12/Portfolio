import stackLiterals from "./stack.json";

export type StackItem = {
  name: string;
  tag?: string;
};

export type StackCategory = {
  id: string;
  label: string;
  description: string;
  items: StackItem[];
};

export const STACK_CATEGORIES: StackCategory[] = stackLiterals as StackCategory[];
