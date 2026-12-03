const categories = [
  "Income",
  "Housing",
  "Groceries",
  "Baby & Kids",
  "Childcare",
  "Transportation",
  "Utilities",
  "Health",
  "Savings",
  "Fun",
];
const EXPENSES_KEY = "fb-expenses";
const BUDGET_KEY = "fb-budget";

let expenses = JSON.parse(localStorage.getItem(EXPENSES_KEY)) || [];
let monthlyBudget = Number(localStorage.getItem(BUDGET_KEY)) || 0;

const budgetForm = document.querySelector("#budget-form");
const budgetInput = document.querySelector("#budget-amount");
const expenseForm = document.querySelector("#expense-form");
const categorySelect = document.querySelector("#category");
const summary = document.querySelector("#summary");
const expenseList = document.querySelector("#expense-list");

function formatMoney(amount) {
  return `$${amount.toFixed(2)}`;
}

function currentMonth() {
  const now = new Date();
  const month = `${now.getMonth() + 1}`.padStart(2, "0");
  return `${now.getFullYear()}-${month}`;
}

function saveExpenses() {
  localStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses));
}

function renderCategories() {
  const options = categories
    .map((category) => `<option value="${category}">${category}</option>`)
    .join("");
  categorySelect.insertAdjacentHTML("beforeend", options);
}

function renderSummary() {
  const monthEntries = expenses.filter((entry) =>
    entry.date.startsWith(currentMonth()),
  );

  const income = monthEntries
    .filter((entry) => entry.category === "Income")
    .reduce((sum, entry) => sum + entry.amount, 0);

  const monthExpenses = monthEntries.filter(
    (entry) => entry.category !== "Income",
  );
  const spent = monthExpenses.reduce((sum, entry) => sum + entry.amount, 0);
  const leftOver = income - spent;
  const remaining = monthlyBudget - spent;

  const categoryTotals = categories
    .filter((category) => category !== "Income")
    .map((category) => ({
      category,
      total: monthExpenses
        .filter((entry) => entry.category === category)
        .reduce((sum, entry) => sum + entry.amount, 0),
    }))
    .filter((item) => item.total > 0);

  let budgetStatus;
  if (monthlyBudget === 0) {
    budgetStatus = `<p>Set a monthly budget to see what you have left.</p>`;
  } else if (remaining < 0) {
    budgetStatus = `<p class="warning">Over budget by ${formatMoney(Math.abs(remaining))}</p>`;
  } else {
    budgetStatus = `<p>Budget remaining: ${formatMoney(remaining)}</p>`;
  }

  let incomeStatus;
  if (leftOver < 0) {
    incomeStatus = `<p class="warning">Spending is ${formatMoney(Math.abs(leftOver))} more than income</p>`;
  } else {
    incomeStatus = `<p>Left over: ${formatMoney(leftOver)}</p>`;
  }

  summary.innerHTML = `
    <p>Income: ${formatMoney(income)}</p>
    <p>Spent: ${formatMoney(spent)}</p>
    ${incomeStatus}
    <p>Budget: ${formatMoney(monthlyBudget)}</p>
    ${budgetStatus}
    <ul class="category-totals">
      ${categoryTotals.map((item) => `<li>${item.category}: ${formatMoney(item.total)}</li>`).join("")}
    </ul>
  `;
}

function renderExpenses() {
  if (expenses.length === 0) {
    expenseList.innerHTML = `<li>No entries yet. Add your first one with the form.</li>`;
    return;
  }

  const sorted = [...expenses].sort((a, b) => b.date.localeCompare(a.date));
  expenseList.innerHTML = sorted
    .map(
      (expense) => `
      <li>
        <span>
          ${expense.description} - ${expense.category === "Income" ? "+" : ""}${formatMoney(expense.amount)}
          <span class="expense-meta">${expense.category} | ${expense.date}</span>
        </span>
        <button type="button" class="delete" data-id="${expense.id}" aria-label="Delete ${expense.description}">Delete</button>
      </li>`,
    )
    .join("");
}

function render() {
  renderSummary();
  renderExpenses();
}

function saveBudget(event) {
  event.preventDefault();
  monthlyBudget = Number(budgetInput.value);
  localStorage.setItem(BUDGET_KEY, `${monthlyBudget}`);
  render();
}

function addExpense(event) {
  event.preventDefault();
  const data = new FormData(expenseForm);

  const expense = {
    id: Date.now(),
    description: data.get("description").trim(),
    amount: Number(data.get("amount")),
    category: data.get("category"),
    date: data.get("date"),
  };

  expenses.push(expense);
  saveExpenses();
  expenseForm.reset();
  render();
}

function deleteExpense(event) {
  if (!event.target.matches(".delete")) return;
  const id = Number(event.target.dataset.id);
  expenses = expenses.filter((expense) => expense.id !== id);
  saveExpenses();
  render();
}

budgetForm.addEventListener("submit", saveBudget);
expenseForm.addEventListener("submit", addExpense);
expenseList.addEventListener("click", deleteExpense);

renderCategories();
if (monthlyBudget > 0) {
  budgetInput.value = `${monthlyBudget}`;
}
render();
