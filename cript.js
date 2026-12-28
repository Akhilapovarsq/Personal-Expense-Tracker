
let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

const form = document.getElementById("transactionForm");
const list = document.getElementById("transactionList");

document.getElementById("date").value =
    new Date().toLocaleDateString("en-CA");

function saveData() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

function formatMoney(amount) {
    return "₹" + amount.toLocaleString("en-IN", {
        maximumFractionDigits: 2
    });
}

function updateSummary() {
    let income = 0;
    let expense = 0;

    transactions.forEach(item => {
        if (item.type === "income") {
            income += item.amount;
        } else {
            expense += item.amount;
        }
    });

    document.getElementById("income").textContent =
        formatMoney(income);

    document.getElementById("expense").textContent =
        formatMoney(expense);

    document.getElementById("balance").textContent =
        formatMoney(income - expense);
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const title = document.getElementById("title").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;
    const date = document.getElementById("date").value;

    if (!title || !date || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid details!");
        return;
    }

    transactions.push({
        id: Date.now() + Math.random(),
        title,
        amount,
        type,
        date
    });

    saveData();
    form.reset();

    document.getElementById("date").value =
        new Date().toLocaleDateString("en-CA");

    displayTransactions();
});

function displayTransactions() {
    list.innerHTML = "";

    const search = document.getElementById("search")
        .value.toLowerCase();

    const filtered = transactions.filter(item =>
        item.title.toLowerCase().includes(search) ||
        item.type.toLowerCase().includes(search)
    );

    filtered.forEach(item => {
        const tr = document.createElement("tr");

        const values = [
            item.title,
            formatMoney(item.amount),
            item.type,
            item.date
        ];

        values.forEach((value, index) => {
            const td = document.createElement("td");
            td.textContent = value;

            if (index === 2) {
                td.className = item.type === "income"
                    ? "income-text"
                    : "expense-text";
            }

            tr.appendChild(td);
        });

        const action = document.createElement("td");
        const button = document.createElement("button");

        button.textContent = "Delete";
        button.className = "delete-btn";

        button.addEventListener("click", () => {
            deleteTransaction(item.id);
        });

        action.appendChild(button);
        tr.appendChild(action);
        list.appendChild(tr);
    });

    if (filtered.length === 0) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");

        td.colSpan = 5;
        td.textContent = "No transactions found";

        tr.appendChild(td);
        list.appendChild(tr);
    }

    updateSummary();
}

function deleteTransaction(id) {
    if (confirm("Delete this transaction?")) {
        transactions = transactions.filter(
            item => item.id !== id
        );

        saveData();
        displayTransactions();
    }
}

document.getElementById("search").addEventListener(
    "input",
    displayTransactions
);

displayTransactions();
