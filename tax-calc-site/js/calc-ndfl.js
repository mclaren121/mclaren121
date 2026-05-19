function calculateNdf() {
  const income = parseFloat(document.getElementById('incomeAmount').value) || 0;
  const type = document.getElementById('incomeType').value;
  const children = parseInt(document.getElementById('childrenCount').value) || 0;

  const rate = type === 'resident' ? 0.13 : 0.30;
  const childDeduction = children * 1400;
  const taxableIncome = Math.max(0, income - childDeduction);
  const tax = Math.round(taxableIncome * rate);
  const afterTax = income - tax;

  document.getElementById('ndflRate').textContent = (rate * 100).toFixed(0) + '%';
  document.getElementById('ndflTaxable').textContent = format(taxableIncome);
  document.getElementById('ndflTax').textContent = format(tax);
  document.getElementById('ndflAfter').textContent = format(afterTax);
}

function format(amount) {
  return Math.round(amount).toLocaleString('ru-RU') + ' ₽';
}

document.addEventListener('DOMContentLoaded', calculateNdf);
['incomeAmount', 'incomeType', 'childrenCount'].forEach(function(id) {
  var el = document.getElementById(id);
  if (el) { el.addEventListener('input', calculateNdf); el.addEventListener('change', calculateNdf); }
});
