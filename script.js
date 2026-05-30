// ===== Simple Contact Manager =====

// Get the things we need from the page
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const emailInput = document.getElementById("email");
const addBtn = document.getElementById("addBtn");
const searchInput = document.getElementById("search");
const list = document.getElementById("list");
const count = document.getElementById("count");

// This array holds all our contacts.
// We load saved contacts from the browser, or start with an empty list.
let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

// Which contact we're currently editing.
// -1 means we're adding a brand-new contact (not editing).
let editingIndex = -1;

// Save the contacts array into the browser so they don't disappear on refresh
function save() {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}

// Make the two-letter initials for the avatar, e.g. "Jane Doe" -> "JD"
function getInitials(name) {
  const parts = name.trim().split(" ");
  let initials = parts[0][0];
  if (parts.length > 1) {
    initials += parts[parts.length - 1][0];
  }
  return initials.toUpperCase();
}

// Draw all the contacts on the page
function showContacts() {
  // What the user typed in the search box (lowercase so it's not case-sensitive)
  const searchText = searchInput.value.toLowerCase();

  // Empty the list first, then add each contact again
  list.innerHTML = "";

  let shown = 0;

  for (let i = 0; i < contacts.length; i++) {
    const c = contacts[i];

    // Skip this contact if it doesn't match the search
    const matches =
      c.name.toLowerCase().includes(searchText) ||
      c.phone.toLowerCase().includes(searchText) ||
      c.email.toLowerCase().includes(searchText);

    if (!matches) continue;
    shown++;

    // Build one contact card.
    // The pencil button edits contact i, the X button deletes it.
    list.innerHTML += `
      <div class="card">
        <div class="avatar">${getInitials(c.name)}</div>
        <div class="card-body">
          <div class="card-name">${c.name}</div>
          <div class="card-sub">${c.phone || c.email}</div>
        </div>
        <div class="actions">
          <button class="edit" onclick="editContact(${i})">✎</button>
          <button class="delete" onclick="deleteContact(${i})">✕</button>
        </div>
      </div>
    `;
  }

  // Show a friendly message if there are no contacts to show
  if (shown === 0) {
    list.innerHTML = `
      <div class="empty">
        <h3>No contacts</h3>
        <p>Add someone using the form above.</p>
      </div>
    `;
  }

  // Update the count at the top
  count.textContent = contacts.length + " contacts";
}

// Runs when the button is clicked.
// It either adds a new contact OR saves changes to the one being edited.
function addContact() {
  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const email = emailInput.value.trim();

  // A name is required
  if (name === "") {
    alert("Please enter a name.");
    return;
  }
  if ((phone === "" && email === "")) {
    alert("Please enter at least one contact method.");
    return;
  }

  if (editingIndex === -1) {
    // Not editing — add a brand-new contact to the array
    contacts.push({ name: name, phone: phone, email: email });
  } else {
    // Editing — overwrite the contact we picked
    contacts[editingIndex] = { name: name, phone: phone, email: email };
    editingIndex = -1; // go back to "add" mode
    addBtn.textContent = "Add Contact";
  }

  save();
  showContacts();

  // Clear the form
  nameInput.value = "";
  phoneInput.value = "";
  emailInput.value = "";
}

// Load a contact's details into the form so the user can change them
function editContact(i) {
  const c = contacts[i];

  nameInput.value = c.name;
  phoneInput.value = c.phone;
  emailInput.value = c.email;

  // Remember which contact we're editing, and change the button text
  editingIndex = i;
  addBtn.textContent = "Update Contact";

  // Jump up to the form and focus the name field
  nameInput.focus();
}

// Delete the contact at position i in the array
function deleteContact(i) {
  contacts.splice(i, 1); // remove 1 item at position i

  // If we were editing, cancel that since the positions just shifted
  editingIndex = -1;
  addBtn.textContent = "Add Contact";

  save();
  showContacts();
}

// Make the buttons and search box work
addBtn.addEventListener("click", addContact);
searchInput.addEventListener("input", showContacts);

// Show the contacts when the page first loads
showContacts();