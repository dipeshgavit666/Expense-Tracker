import express, { Request, Response } from "express";
import { ExpenseCategory, IExpense } from "./types";
import { stat } from "node:fs";

const app = express();
const port = 5000;
app.use(express.json());

export const fakeExpense: IExpense[] = [
  {
    id: "1",
    userId: "user_001",
    amount: 250,
    category: ExpenseCategory.FOOD,
    description: "Lunch at local restaurant",
    date: new Date("2026-04-01"),
    createtAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "2",
    userId: "user_001",
    amount: 1200,
    category: ExpenseCategory.SHOPPING,
    description: "Bought new headphones",
    date: new Date("2026-04-02"),
    createtAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "3",
    userId: "user_001",
    amount: 80,
    category: ExpenseCategory.TRANSPORT,
    description: "Auto fare",
    date: new Date("2026-04-03"),
    createtAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "4",
    userId: "user_001",
    amount: 500,
    category: ExpenseCategory.ENTERTAINMENT,
    description: "Movie tickets",
    date: new Date("2026-04-04"),
    createtAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "5",
    userId: "user_001",
    amount: 2000,
    category: ExpenseCategory.BILLS,
    description: "Electricity bill",
    date: new Date("2026-04-05"),
    createtAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "6",
    userId: "user_001",
    amount: 300,
    category: ExpenseCategory.HEALTH,
    description: "Medicines",
    date: new Date("2026-04-06"),
    createtAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "7",
    userId: "user_001",
    amount: 1500,
    category: ExpenseCategory.EDUCATION,
    description: "Online course subscription",
    date: new Date("2026-04-07"),
    createtAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "8",
    userId: "user_001",
    amount: 60,
    category: ExpenseCategory.TRANSPORT,
    description: "Bus ticket",
    date: new Date("2026-04-08"),
    createtAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "9",
    userId: "user_001",
    amount: 400,
    category: ExpenseCategory.FOOD,
    description: "Dinner with friends",
    date: new Date("2026-04-09"),
    createtAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "10",
    userId: "user_001",
    amount: 700,
    category: ExpenseCategory.OTHER,
    description: "Miscellaneous expenses",
    date: new Date("2026-04-10"),
    createtAt: new Date(),
    updatedAt: new Date(),
  },
];

app.get("/", (req, res) => {
  res.send("hello");
});

//healthcheck route
app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "server is running" });
});

//get all expenses
app.get("/api/expenses", (req: Request, res: Response) => {
  const response = {
    success: true,
    data: fakeExpense,
    message: "Expenses retrieved successfully",
  };

  res.status(200).json(response);
});

//get expense by id
app.get("/api/expenses/:id", (req: Request, res: Response) => {
  const { id } = req.params;

  const expense = fakeExpense.find((exp) => exp.id === id);

  if (!expense) {
    const response = {
      success: false,
      error: "expense not found",
    };

    return res.status(404).json(response);
  }

  const response = {
    success: true,
    data: expense,
    message: "expense retieved successfully",
  };

  return res.status(200).json(response);
});

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
