let total = 0;
let saved = [];

function save() {
  localStorage.setItem("expenses", JSON.stringify(saved));
}

function showTotal() {
  document.getElementById("total").textContent = total;
}

function showExpense(item) {
  let li = document.createElement("li");
  li.textContent = item.name + " - ₹" + item.amount;

  let del = document.createElement("button");
  del.textContent = "Delete";
  del.onclick = function () {
    li.remove();
    let index = saved.indexOf(item);
    saved.splice(index, 1);
    fetch("http://localhost:3000/expenses/" + index, { method:  "DELETE" });
    save();
    total = total - item.amount;
    showTotal();
  };

  li.appendChild(del);
  document.getElementById("items").appendChild(li);
  total = total + item.amount;
  showTotal();
}

document.getElementById("addBtn").onclick = function () {
  let name = document.getElementById("name").value;
  let amount = Number(document.getElementById("amount").value);

  if (name === "" || amount <= 0) {
    alert("Please enter name and amount");
    return;
  }

  let item = { name: name, amount: amount };
  saved.push(item);
  save();
  showExpense(item);

  fetch("http://localhost:3000/expenses", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(item)
  });

  document.getElementById("name").value = "";
  document.getElementById("amount").value = "";
};

fetch("http://localhost:3000/expenses")
  .then(res => res.json())
  .then(data => {
    saved = data;
    for (let item of saved) {
      showExpense(item);
    }
  });