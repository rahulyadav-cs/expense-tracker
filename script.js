* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
}

body {
    background: #f4f7fb;
    color: #222;
    min-height: 100vh;
}

.container {
    width: 90%;
    max-width: 900px;
    margin: 40px auto;
}

h1 {
    text-align: center;
    color: #1e3a8a;
    margin-bottom: 10px;
}

.container > p {
    text-align: center;
    color: #666;
    margin-bottom: 30px;
}

/* Balance Card */
.balance-card {
    background: linear-gradient(135deg, #2563eb, #1e40af);
    color: white;
    padding: 25px;
    border-radius: 15px;
    text-align: center;
    margin-bottom: 25px;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
}

.balance-card h2 {
    font-size: 18px;
    margin-bottom: 10px;
}

.balance-card h3 {
    font-size: 32px;
}

/* Form */
.form-card {
    background: white;
    padding: 25px;
    border-radius: 15px;
    box-shadow: 0 5px 18px rgba(0, 0, 0, 0.08);
    margin-bottom: 25px;
}

.form-card h2 {
    margin-bottom: 20px;
    color: #1e3a8a;
}

input,
select {
    width: 100%;
    padding: 12px;
    margin-bottom: 15px;
    border: 1px solid #ddd;
    border-radius: 8px;
    font-size: 15px;
    outline: none;
}

input:focus,
select:focus {
    border-color: #2563eb;
}

button {
    width: 100%;
    padding: 12px;
    border: none;
    border-radius: 8px;
    background: #2563eb;
    color: white;
    font-size: 16px;
    cursor: pointer;
    transition: 0.3s;
}

button:hover {
    background: #1d4ed8;
    transform: translateY(-1px);
}

/* Transactions */
.transactions {
    background: white;
    padding: 25px;
    border-radius: 15px;
    box-shadow: 0 5px 18px rgba(0, 0, 0, 0.08);
}

.transactions h2 {
    color: #1e3a8a;
    margin-bottom: 20px;
}

.transaction {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px;
    border-bottom: 1px solid #eee;
}

.transaction:last-child {
    border-bottom: none;
}

.transaction-info h4 {
    margin-bottom: 5px;
}

.transaction-info small {
    color: #777;
}

.income {
    color: #16a34a;
    font-weight: bold;
}

.expense {
    color: #dc2626;
    font-weight: bold;
}

/* Responsive Design */
@media (max-width: 600px) {
    .container {
        width: 94%;
        margin: 25px auto;
    }

    .balance-card h3 {
        font-size: 27px;
    }

    .transaction {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
    }
}
