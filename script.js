document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("moneyForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const type = document.getElementById("type").value;
      const amount = document.getElementById("amount").value;
      const desc = document.getElementById("desc").value;

      if (amount <= 0) {
        alert("Enter a valid amount");
        return;
      }

      let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

      transactions.push({
        type,
        amount: Number(amount),
        desc,
      });

      localStorage.setItem("transactions", JSON.stringify(transactions));

      alert("Saved successfully!");
      form.reset();
    });
  }
});

function loadDashboard() {
  let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

  let income = 0;
  let expense = 0;

  const list = document.getElementById("list");

  if (!list) return;

  list.innerHTML = "";

  transactions.forEach((t) => {
    let li = document.createElement("li");
    li.textContent = `${t.desc} - ${t.amount}`;

    list.appendChild(li);

    if (t.type === "income") {
      income += t.amount;
    } else {
      expense += t.amount;
    }
  });

  let balance = income - expense;

  document.getElementById("income").textContent = income;
  document.getElementById("expense").textContent = expense;
  document.getElementById("balance").textContent = balance;
}

document.addEventListener("DOMContentLoaded", loadDashboard);