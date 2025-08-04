# Sistema de Reembolso - React + TypeScript

Este projeto é uma versão React com TypeScript do sistema de reembolso original, mantendo toda a funcionalidade e design do projeto original.

## 🚀 Funcionalidades

- **Formulário de Despesas**: Adicionar novas despesas com nome, categoria e valor
- **Categorias**: Alimentação, Hospedagem, Serviços, Transporte, Outros
- **Formatação de Moeda**: Formatação automática em Real Brasileiro (R$)
- **Lista de Despesas**: Exibir todas as despesas adicionadas com ícones
- **Cálculo de Total**: Soma automática de todas as despesas
- **Remoção de Itens**: Deletar despesas individuais
- **Design Responsivo**: Funciona em desktop e mobile

## 🛠️ Tecnologias Utilizadas

- **React 19.1.1**: Biblioteca JavaScript para interfaces
- **TypeScript 4.9.5**: Tipagem estática para JavaScript
- **CSS Modules**: Estilos modulares e organizados
- **HTML5**: Estrutura semântica

## 📁 Estrutura do Projeto

```
refund-system-react/
├── public/
│   ├── img/                    # Ícones SVG
│   │   ├── logo.svg
│   │   ├── food.svg
│   │   ├── accommodation.svg
│   │   ├── services.svg
│   │   ├── transport.svg
│   │   ├── others.svg
│   │   ├── remove.svg
│   │   └── chevron-down.svg
│   └── index.html
├── src/
│   ├── components/             # Componentes React
│   │   ├── ExpenseForm.tsx     # Formulário de despesas
│   │   ├── ExpenseForm.css     # Estilos do formulário
│   │   ├── ExpenseList.tsx     # Lista de despesas
│   │   └── ExpenseList.css     # Estilos da lista
│   ├── types/                  # Definições TypeScript
│   │   └── index.ts
│   ├── utils/                  # Utilitários
│   │   └── currency.ts         # Formatação de moeda
│   ├── data/                   # Dados estáticos
│   │   └── categories.ts       # Categorias de despesas
│   ├── App.tsx                 # Componente principal
│   ├── App.css                 # Estilos principais
│   └── index.tsx               # Ponto de entrada
└── package.json
```

## 🚀 Como Executar

1. **Instalar dependências**:
   ```bash
   npm install
   ```

2. **Executar em modo de desenvolvimento**:
   ```bash
   npm start
   ```

3. **Abrir no navegador**:
   O projeto será aberto automaticamente em `http://localhost:3000`

## 📦 Scripts Disponíveis

- `npm start`: Executa o projeto em modo de desenvolvimento
- `npm build`: Cria a versão de produção
- `npm test`: Executa os testes
- `npm eject`: Ejeta a configuração do Create React App

## 🎨 Componentes

### ExpenseForm
- Gerencia o formulário de adição de despesas
- Formatação automática de valores monetários
- Validação de campos obrigatórios
- Limpeza automática do formulário após envio

### ExpenseList
- Exibe a lista de despesas adicionadas
- Cálculo automático do total
- Funcionalidade de remoção de itens
- Ícones dinâmicos baseados na categoria

## 🔧 Melhorias Implementadas

1. **TypeScript**: Tipagem estática para maior segurança
2. **Componentização**: Código organizado em componentes reutilizáveis
3. **Hooks**: Uso de useState para gerenciamento de estado
4. **Utilitários**: Funções separadas para formatação de moeda
5. **Tipos**: Interfaces TypeScript bem definidas
6. **Estrutura**: Organização clara de pastas e arquivos

## 🎯 Funcionalidades Mantidas

- ✅ Formatação de moeda brasileira
- ✅ Validação de formulário
- ✅ Adição e remoção de despesas
- ✅ Cálculo automático de total
- ✅ Design responsivo
- ✅ Ícones por categoria
- ✅ Interface idêntica ao projeto original

## 📱 Responsividade

O projeto mantém a responsividade do original:
- **Desktop**: Layout em duas colunas
- **Tablet**: Layout adaptativo
- **Mobile**: Layout em coluna única

## 🔄 Migração do Projeto Original

Este projeto foi migrado do HTML/CSS/JavaScript vanilla para React + TypeScript, mantendo:
- Design visual idêntico
- Funcionalidades completas
- Performance otimizada
- Código mais organizado e manutenível
