let transactions = [];

function addTransaction() {
    const description = document.getElementById("description").value;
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
        type: type
    };

    transactions.push(transaction);

    updateTracker();

    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";
}

function updateTracker() {
    let income = 0;
    let expense = 0;

    const transactionList = document.getElementById("transactionList");

    transactionList.innerHTML = "";

    transactions.forEach(function(transaction) {

        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }

        const li = document.createElement("li");

        li.innerHTML = `
            ${transaction.description} - ₹${transaction.amount}
        `;

        transactionList.appendChild(li);
    });

    const balance = income - expense;

    document.getElementById("income").textContent = `₹${income}`;
    document.getElementById("expense").textContent = `₹${expense}`;
    document.getElementById("balance").textContent = `₹${balance}`;
}
