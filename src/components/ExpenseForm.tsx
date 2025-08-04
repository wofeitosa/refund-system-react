import React, { useState } from 'react';
import { Expense, ExpenseFormData } from '../types';
import { categories } from '../data/categories';
import { formatInputCurrency } from '../utils/currency';
import './ExpenseForm.css';

interface ExpenseFormProps {
  onAddExpense: (expense: Expense) => void;
}

export const ExpenseForm: React.FC<ExpenseFormProps> = ({ onAddExpense }) => {
  const [formData, setFormData] = useState<ExpenseFormData>({
    expense: '',
    category: '',
    amount: ''
  });

  const handleInputChange = (field: keyof ExpenseFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAmountChange = (value: string) => {
    const formattedValue = formatInputCurrency(value);
    setFormData(prev => ({
      ...prev,
      amount: formattedValue
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.expense || !formData.category || !formData.amount) {
      alert('Por favor, preencha todos os campos.');
      return;
    }

    const selectedCategory = categories.find(cat => cat.id === formData.category);
    
    if (!selectedCategory) {
      alert('Categoria inválida.');
      return;
    }

    const newExpense: Expense = {
      id: new Date().getTime(),
      expense: formData.expense,
      category_id: formData.category,
      category_name: selectedCategory.name,
      amount: formData.amount,
      created_at: new Date(),
    };

    onAddExpense(newExpense);
    
    // Limpa o formulário
    setFormData({
      expense: '',
      category: '',
      amount: ''
    });
  };

  return (
    <form onSubmit={handleSubmit} className="expense-form">
      <h1>Solicitação de reembolso</h1>
      <p>
        Informe os dados da despesa para solicitar reembolso. A despesa será
        analisada e reembolsada em até 30 dias.
      </p>

      <fieldset>
        <legend>Nome da despesa</legend>
        <input
          type="text"
          id="expense"
          name="expense"
          value={formData.expense}
          onChange={(e) => handleInputChange('expense', e.target.value)}
          required
        />
      </fieldset>

      <div className="inputs-row">
        <fieldset>
          <legend>Categoria</legend>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={(e) => handleInputChange('category', e.target.value)}
            required
          >
            <option value="" disabled>
              Selecione
            </option>
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </fieldset>

        <fieldset>
          <legend>Valor da despesa</legend>
          <input
            type="text"
            name="amount"
            id="amount"
            placeholder="R$ 0,00"
            value={formData.amount}
            onChange={(e) => handleAmountChange(e.target.value)}
            required
          />
        </fieldset>
      </div>

      <button type="submit">Adicionar despesa</button>
    </form>
  );
}; 