let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const budget = 10000;

function addExpense() {

    const description = document.getElementById("description").value;
    const amount = Number(document.getElementById("amount").value);
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;

    if (description === "" || amount <= 0 || date === "") {
        alert("Please enter valid expense details.");
        return;
    }

    const expense = {
        id: Date.now(),
        description: description,
        amount: amount,
        category: category,
        date: date
    };

    expenses.push(expense);

    saveExpenses();
    displayExpenses();
    clearForm();
}

function displayExpenses() {

    const list = document.getElementById("expenseList");

    list.innerHTML = "";

    let total = 0;

    expenses.forEach(expense => {

        total += expense.amount;

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${expense.description}</td>
            <td>₹${expense.amount}</td>
            <td>${expense.category}</td>
            <td>${expense.date}</td>
            <td>
                <button class="delete"
                    onclick="deleteExpense(${expense.id})">
                    Delete
                </button>
            </td>
        `;

        list.appendChild(row);
    });

    document.getElementById("budget").textContent = budget;
    document.getElementById("total").textContent = total;
    document.getElementById("remaining").textContent = budget - total;
}

function deleteExpense(id) {

    expenses = expenses.filter(expense => expense.id !== id);

    saveExpenses();
    displayExpenses();
}

function saveExpenses() {

    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function clearForm() {

    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("date").value = "";
}

displayExpenses();