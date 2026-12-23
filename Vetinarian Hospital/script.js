const form = document.getElementById("form");
const search = document.getElementById("search");
const list = document.getElementById("list");
const fields = ["animal", "species", "owner", "phone", "date", "notes"];

// Load saved records, or start with an empty list
let records = JSON.parse(localStorage.getItem("vetRecords")) || [];

// Save records in the browser
function save() {
  localStorage.setItem("vetRecords", JSON.stringify(records));
}

// Display records that match the search
function show() {
  const word = search.value.toLowerCase();
  list.innerHTML = "";

  records
    .filter(r => (r.animal + " " + r.owner).toLowerCase().includes(word))
    .forEach(r => {
      const li = document.createElement("li");
      li.textContent = `${r.animal} (${r.species})
Owner: ${r.owner}, ${r.phone}
${r.date}: ${r.notes}`;

      const button = document.createElement("button");
      button.textContent = "Delete";
      button.addEventListener("click", () => {
        if (confirm(`Delete this record for ${r.animal}?`)) {
          records = records.filter(item => item !== r);
          save();
          show();
        }
      });

      li.appendChild(button);
      list.appendChild(li);
    });
}

// Add a new record
form.addEventListener("submit", event => {
  event.preventDefault(); // stop the page from reloading

  const record = {};
  fields.forEach(id => record[id] = document.getElementById(id).value);

  records.push(record);
  save();
  form.reset();
  show();
});

search.addEventListener("input", show);
show();