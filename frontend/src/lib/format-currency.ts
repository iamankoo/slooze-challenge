export function formatCurrency(
  amount: number,
  country?: 'INDIA' | 'USA'
) {
  if (country === 'USA') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  }

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
}