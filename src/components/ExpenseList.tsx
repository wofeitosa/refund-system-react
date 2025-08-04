import React from 'react';
import { Expense } from '../types';
import { categories } from '../data/categories';
import './ExpenseList.css';

interface ExpenseListProps {
  expenses: Expense[];
  onRemoveExpense: (id: number) => void;
}

export const ExpenseList: React.FC<ExpenseListProps> = ({ expenses, onRemoveExpense }) => {
  const getCategoryIcon = (categoryId: string) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category?.icon || '/img/others.svg';
  };

  const getTotalAmount = (): number => {
    return expenses.reduce((total, expense) => {
      const value = parseFloat(expense.amount.replace(/[^\d,]/g, "").replace(",", "."));
      return total + (isNaN(value) ? 0 : value);
    }, 0);
  };

  const formatAmount = (amount: string): string => {
    return amount.toUpperCase().replace("R$", "");
  };

  return (
    <aside className="expense-list">
      <header>
        <p>
          Minhas solicitações <span className="bullet">&bull;</span>
          <span>{expenses.length} {expenses.length > 1 ? 'despesas' : 'despesa'}</span>
        </p>
        <h2>
          <small>R$</small>
          {getTotalAmount().toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
        </h2>
      </header>

      <ul>
        {expenses.map((expense) => (
          <li key={expense.id} className="expense">
            <img 
              src={getCategoryIcon(expense.category_id)} 
              alt={`Ícone de ${expense.category_name}`} 
            />

            <div className="expense-info">
              <strong>{expense.expense}</strong>
              <span>{expense.category_name}</span>
            </div>

            <span className="expense-amount">
              <small>R$</small>
              {formatAmount(expense.amount)}
            </span>

            <img 
              src="/img/remove.svg" 
              alt="remover" 
              className="remove-icon"
              onClick={() => onRemoveExpense(expense.id)}
            />
          </li>
        ))}
      </ul>
    </aside>
  );
}; 