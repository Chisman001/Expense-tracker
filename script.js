//Getting DOM elements
const balanceElement = document.getElementById('balance');
const incomeElement = document.getElementById('income-balance');
const expenseElement = document.getElementById('expense-balance');
const transactionList = document.getElementById('transaction-list');
const form = document.getElementById('transaction-form');
const textInput = document.getElementById('description');
const amountInput = document.getElementById('amount');


//Get transactions from local storage or initialize an empty array
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

//Function to update local storage
function updateLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

//Add transaction event listener and handler
form.addEventListener('submit', function(e) {
    e.preventDefault();

    const text = textInput.value.trim();
    const amount = parseFloat(amountInput.value.trim());

    if (text === '' || isNaN(amount) || amount === 0) {
        alert('Please enter a valid text and amount');
        return;
    }

    transactions.push(
      {
        id: Date.now(),
        text: text,
        amount: amount
      }
    )
    updateLocalStorage();
    renderTransactions();
    renderSummary();

    form.reset();
});

//Function to render transactions and update balance, income, and expense
function renderTransactions() {
    transactionList.innerHTML = '';

    if (transactions.length === 0) {
      transactionList.innerHTML = '<p class="no-transactions">No transactions yet</p>';
      return;
    }

    const sortedTransactions = [...transactions].reverse();

    sortedTransactions.forEach(function(transaction) {
        const sign = transaction.amount < 0 ? '-' : '+';
        const item = document.createElement('li');
        item.classList.add(transaction.amount < 0 ? 'expense' : 'income');
        item.innerHTML = `
            ${transaction.text} <span>${sign}$${Math.abs(transaction.amount).toFixed(2)}</span>
            <button class="delete-btn" onclick="deleteTransaction(${transaction.id})">x</button>
        `;
        transactionList.appendChild(item);
    });

    

  }

//Function to render balance, income, and expense summary
function renderSummary() {
    const amounts = transactions.map(transaction => transaction.amount);
    const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);
    const income = amounts.filter(item => item > 0).reduce((acc, item) => acc + item, 0).toFixed(2);
    const expense = (amounts.filter(item => item < 0).reduce((acc, item) => acc + item, 0) * -1).toFixed(2);
    balanceElement.innerText = `$${total}`;
    incomeElement.innerText = `$${income}`;
    expenseElement.innerText = `$${expense}`;
}

//Function to delete a transaction
function deleteTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    updateLocalStorage();
    renderTransactions();
    renderSummary();
}

//Initial render
renderTransactions();
renderSummary();
