export interface Expense {
  id: number;
  expense: string;
  category_id: string;
  category_name: string;
  amount: string;
  created_at: Date;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface ExpenseFormData {
  expense: string;
  category: string;
  amount: string;
} 