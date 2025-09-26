const form = document.getElementById("entry-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const entriesList = document.getElementById("entries-list");

const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("total-income");
const expenseEl = document.getElementById("total-expense");

let entries = JSON.parse(localStorage.getItem("entries")) || [];
let editIndex = null;

// Save to Local Storage
function saveEntries() {
  localStorage.setItem("entries", JSON.stringify(entries));
}

// Update Overview Totals
function updateOverview() {
  let income = entries.filter(e => e.type === "income").reduce((sum, e) => sum + e.amount, 0);
  let expense = entries.filter(e => e.type === "expense").reduce((sum, e) => sum + e.amount, 0);
  let balance = income - expense;

  incomeEl.textContent = income;
  expenseEl.textContent = expense;
  balanceEl.textContent = balance;
}

// Render Entries
function renderEntries(filter = "all") {
  entriesList.innerHTML = "";
  entries
    .filter(e => filter === "all" || e.type === filter)
    .forEach((entry, index) => {
      const li = document.createElement("li");
      li.classList.add("flex", "justify-between", "items-center", "p-3", "rounded-lg", "shadow");

      if (entry.type === "income") {
        li.classList.add("border-l-4", "border-green-500", "bg-green-50");
      } else {
        li.classList.add("border-l-4", "border-red-500", "bg-red-50");
      }

      li.innerHTML = `
        <span>${entry.description} - ₹${entry.amount}</span>
        <div class="space-x-2">
          <button class="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600" onclick="editEntry(${index})">Edit</button>
          <button class="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600" onclick="deleteEntry(${index})">Delete</button>
        </div>
      `;

      entriesList.appendChild(li);
    });
  updateOverview();
}

// Add or Update Entry
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const description = descriptionInput.value;
  const amount = parseFloat(amountInput.value);
  const type = typeInput.value;

  if (editIndex !== null) {
    entries[editIndex] = { description, amount, type };
    editIndex = null;
  } else {
    entries.push({ description, amount, type });
  }

  saveEntries();
  renderEntries(document.querySelector('input[name="filter"]:checked').value);
  form.reset();
});

// Edit Entry
function editEntry(index) {
  const entry = entries[index];
  descriptionInput.value = entry.description;
  amountInput.value = entry.amount;
  typeInput.value = entry.type;
  editIndex = index;
}

// Delete Entry
function deleteEntry(index) {
  entries.splice(index, 1);
  saveEntries();
  renderEntries(document.querySelector('input[name="filter"]:checked').value);
}

// Filter Entries
document.querySelectorAll('input[name="filter"]').forEach(radio => {
  radio.addEventListener("change", (e) => {
    renderEntries(e.target.value);
  });
});

// Initial Render
renderEntries();