export function formatCurrencyBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

export function parseCurrencyValue(value: string): number {
  // Remove caracteres não numéricos e substitui vírgula por ponto
  const cleanValue = value.replace(/[^\d,]/g, "").replace(",", ".");
  return Number(cleanValue);
}

export function formatInputCurrency(value: string): string {
  // Remove caracteres não numéricos
  let cleanValue = value.replace(/\D/g, "");
  
  // Transforma em centavos
  const numericValue = Number(cleanValue) / 100;
  
  // Formata como moeda brasileira
  return formatCurrencyBRL(numericValue);
} 