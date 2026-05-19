function calculate() {
  const incomePhys = parseFloat(document.getElementById('incomePhys').value) || 0;
  const incomeLegal = parseFloat(document.getElementById('incomeLegal').value) || 0;
  const period = document.getElementById('period').value;

  let mult = period === 'year' ? 12 : 1;
  if (period === 'year') {
    document.getElementById('resPhys').textContent = format(incomePhys * 12);
    document.getElementById('resLegal').textContent = format(incomeLegal * 12);
  } else {
    document.getElementById('resPhys').textContent = format(incomePhys);
    document.getElementById('resLegal').textContent = format(incomeLegal);
  }

  const totalIncome = (incomePhys + incomeLegal) * mult;
  const maxDeduction = 10000;

  const taxPhysNoDed = incomePhys * mult * 0.04;
  const taxLegalNoDed = incomeLegal * mult * 0.06;
  const taxBefore = taxPhysNoDed + taxLegalNoDed;

  let deductionUsed = Math.min(maxDeduction, taxBefore);
  let taxAfter = taxBefore - deductionUsed;

  document.getElementById('resTaxBefore').textContent = format(taxBefore);
  document.getElementById('resDeduction').textContent = format(deductionUsed);
  document.getElementById('resTax').textContent = format(taxAfter);
}

function format(amount) {
  return Math.round(amount).toLocaleString('ru-RU') + ' ₽';
}

document.addEventListener('DOMContentLoaded', calculate);
['incomePhys', 'incomeLegal', 'period'].forEach(function(id) {
  document.getElementById(id).addEventListener('input', calculate);
  document.getElementById(id).addEventListener('change', calculate);
});
