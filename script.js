// Array to store expenses
let expenses = [];

// Select DOM elements
const expenseInput = document.getElementById('expenseInput');
const addExpenseBtn = document.getElementById('addExpense');
const expenseList = document.getElementById('expenseList');
const totalDisplay = document.getElementById('total');

// Add Expense button event
addExpenseBtn.addEventListener('click', function () {
  const value = expenseInput.value;

  // ✅ Validation: empty or not a number
  if (value === '' || isNaN(value)) {
    alert('Please enter a valid number'); // warning
    return;
  }

  // ✅ Convert to number & push to array
  expenses.push(Number(value));

  // ✅ DOM Manipulation: Show in expense list
  const li = document.createElement('li');
  li.className = 'list-group-item text-center';
  li.innerText = `৳ ${value}`;
  expenseList.appendChild(li);

  // ✅ Array Method: reduce() to calculate total
  const total = expenses.reduce((sum, item) => sum + item, 0);
  totalDisplay.innerText = total;

  // Clear input field
  expenseInput.value = '';
});
