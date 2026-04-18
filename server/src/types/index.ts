export enum ExpenseCategory {
  FOOD = "food",
  TRANSPORT = "transport",
  UTILITIES = "utilities",
  ENTERTAINMENT = "entertainment",
  HEALTH = "health",
  SHOPPING = "shopping",
  EDUCATION = "education",
  SKILLS = "skills",
  INTERNET = "internet",
  BILLS = "bills",
  RENT = "rent",
  OTHER = "other",
}

export interface IExpense {
  id: string;
  userId: string;
  amount: number;
  category: ExpenseCategory;
  description: string;
  date: Date;
  createtAt: Date;
  updatedAt: Date;
}

export interface IUser {
  id: string;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
}
