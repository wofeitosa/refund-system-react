import React, { useState } from 'react';
import { Expense } from './types';
import { ExpenseForm } from './components/ExpenseForm';
import { ExpenseList } from './components/ExpenseList';
import './App.css';

function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  const handleAddExpense = (newExpense: Expense) => {
    setExpenses(prev => [...prev, newExpense]);
  };

  const handleRemoveExpense = (id: number) => {
    setExpenses(prev => prev.filter(expense => expense.id !== id));
  };

  return (
    <main>
      <img src="/img/logo.svg" alt="Convert logo" className="logo" />

      <section>
        <ExpenseForm onAddExpense={handleAddExpense} />
        <ExpenseList 
          expenses={expenses} 
          onRemoveExpense={handleRemoveExpense} 
        />
      </section>
    </main>
  );
}

export default App;
