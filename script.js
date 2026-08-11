let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function addTransaction() {
    const description = document.getElementById("description").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;

    if (description === "" || amount <= 0) {
        alert("Please enter a valid description and amount.");
        return;
    }

    const transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: type,
        date: new Date().toLocaleDateString()
    };

    transactions.push(transaction);

    saveTransactions();
    updateTracker();

    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";
}

function deleteTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);

    saveTransactions();
    updateTracker();
}

function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function updateTracker() {
    let income = 0;
    let expense = 0;

    transactions.forEach(transaction => {
        if (transaction.type === "Income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }
    });

    const balance = income - expense;

    document.getElementById("balance").textContent =
        "₹" + balance.toLocaleString("en-IN");

    document.getElementById("income").textContent =
        "₹" + income.toLocaleString("en-IN");

    document.getElementById("expense").textContent =
        "₹" + expense.toLocaleString("en-IN");

    displayTransactions();
}

function displayTransactions() {
    const list = document.getElementById("transaction-list");

    if (!list) return;

    list.innerHTML = "";

    if (transactions.length === 0) {
        list.innerHTML = "<p>No transactions yet.</p>";
        return;
    }

    transactions.forEach(transaction => {
        const item = document.createElement("div");

        item.className = "transaction";

        item.innerHTML = `
            <div class="transaction-info">
                <h4>${transaction.description}</h4>
                <small>${transaction.date}</small>
            </div>

            <div>
                <span class="${transaction.type === "Income" ? "income" : "expense"}">
                    ${transaction.type === "Income" ? "+" : "-"}₹${transaction.amount.toLocaleString("en-IN")}
                </span>

                <button onclick="deleteTransaction(${transaction.id})"
                        style="width:auto; margin-left:10px; padding:6px 10px; background:#dc2626;">
                    Delete
                </button>
            </div>
        `;

        list.appendChild(item);
    });
}

updateTracker();

console.log("Expense Tracker JavaScript is working!");
