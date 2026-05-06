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
