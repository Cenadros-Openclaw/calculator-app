const display = document.getElementById('display');
const keys = document.querySelector('.keys');

let expression = '';

function safeEval(expr) {
  if (!expr) return '0';
  // Allow only numbers, operators, decimal point, parentheses and spaces.
  if (!/^[0-9+\-*/%.()\s]+$/.test(expr)) return 'Error';

  try {
    const result = Function(`"use strict"; return (${expr})`)();
    if (!Number.isFinite(result)) return 'Error';
    return String(result);
  } catch {
    return 'Error';
  }
}

function updateDisplay() {
  display.value = expression || '0';
}

keys.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;

  const value = btn.dataset.value;
  const action = btn.dataset.action;

  if (value) {
    expression += value;
    updateDisplay();
    return;
  }

  if (action === 'clear') {
    expression = '';
    updateDisplay();
  } else if (action === 'delete') {
    expression = expression.slice(0, -1);
    updateDisplay();
  } else if (action === 'equals') {
    expression = safeEval(expression);
    updateDisplay();
  }
});

window.addEventListener('keydown', (e) => {
  const allowed = '0123456789+-*/%.()';

  if (allowed.includes(e.key)) {
    expression += e.key;
    updateDisplay();
  } else if (e.key === 'Enter') {
    expression = safeEval(expression);
    updateDisplay();
  } else if (e.key === 'Backspace') {
    expression = expression.slice(0, -1);
    updateDisplay();
  } else if (e.key === 'Escape') {
    expression = '';
    updateDisplay();
  }
});
