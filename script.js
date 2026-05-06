document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("moneyForm");

  // SAVE DATA (ADD PAGE)
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const type = document.getElementById("type").value;
      const amount = document.getElementById("amount").value;
      const desc = document.getElementById("desc").value;

      if (!amount || amount <= 0) {
        alert("Please enter a valid amount");
        return;
      }

      let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

      transactions.push({
        type: type,
        amount: Number(amount),
        desc: desc,
      });

      localStorage.setItem("transactions", JSON.stringify(transactions));

      alert("Transaction saved!");
      form.reset();
    });
  }

  
  // DASHBOARD LOGIC
  const incomeEl = document.getElementById("income");
  const expenseEl = document.getElementById("expense");
  const balanceEl = document.getElementById("balance");
  const list = document.getElementById("list");

  if (incomeEl && expenseEl && balanceEl && list) {
    function renderDashboard() {
      let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

      let income = 0;
      let expense = 0;

      list.innerHTML = "";

      transactions.forEach((t, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
          ${t.desc} - KES ${t.amount}
          <button class="delete-btn" data-index="${index}">❌</button>
        `;

        list.appendChild(li);

        if (t.type === "income") {
          income += t.amount;
        } else {
          expense += t.amount;
        }
      });

      let balance = income - expense;

      incomeEl.textContent = income;
      expenseEl.textContent = expense;
      balanceEl.textContent = balance;
    }

    // INITIAL LOAD
    renderDashboard();

    // DELETE FUNCTION
    list.addEventListener("click", function (e) {
      if (e.target.classList.contains("delete-btn")) {
        const index = e.target.getAttribute("data-index");

        let transactions =
          JSON.parse(localStorage.getItem("transactions")) || [];

        transactions.splice(index, 1);

        localStorage.setItem("transactions", JSON.stringify(transactions));

        renderDashboard(); // refresh without reloading page
      }
    });
  }
});
