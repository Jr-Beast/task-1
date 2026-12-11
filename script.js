const API_URL = "https://jsonplaceholder.typicode.com/users";

const output = document.getElementById("output");
const statusEl = document.getElementById("status");
const buttons = document.querySelectorAll("button");

// Reusable async function: fetches a URL and returns parsed JSON
async function getJSON(url) {
  const response = await fetch(url);       // wait for the HTTP response

  if (!response.ok) {                       // fetch only rejects on network errors,
    throw new Error(`Request failed with status ${response.status}`); // so check the status
  }

  return await response.json();             // wait for the body to be parsed
}

// Load every user
async function loadAllUsers() {
  setLoading(true, "Loading users…");
  try {
    const users = await getJSON(API_URL);
    showUsers(users);
    setStatus(`Loaded ${users.length} users.`);
  } catch (error) {
    showError(error);
  } finally {
    setLoading(false);
  }
}

// Load a single user by ID
async function loadOneUser() {
  const id = document.getElementById("userId").value;
  setLoading(true, `Loading user ${id}…`);
  try {
    const user = await getJSON(`${API_URL}/${id}`);
    showUsers([user]);
    setStatus(`Loaded user ${id}.`);
  } catch (error) {
    showError(error);
  } finally {
    setLoading(false);
  }
}

// Request a URL that doesn't exist to show error handling
async function testError() {
  setLoading(true, "Requesting a missing page…");
  try {
    await getJSON("https://jsonplaceholder.typicode.com/not-a-real-endpoint");
  } catch (error) {
    showError(error);
  } finally {
    setLoading(false);
  }
}

// ---- Display helpers ----
function showUsers(users) {
  output.innerHTML = "";
  users.forEach((user) => {
    const card = document.createElement("article");
    card.className = "card user";
    card.innerHTML = "<h2></h2><p></p><p></p><p></p>";
    card.children[0].textContent = user.name;
    card.children[1].textContent = `Email: ${user.email}`;
    card.children[2].textContent = `City: ${user.address.city}`;
    card.children[3].textContent = `Company: ${user.company.name}`;
    output.appendChild(card);
  });
}

function setStatus(text, isError = false) {
  statusEl.textContent = text;
  statusEl.classList.toggle("error", isError);
}

function showError(error) {
  output.innerHTML = "";
  setStatus(`Error: ${error.message}`, true);
  console.error(error);
}

function setLoading(isLoading, text) {
  buttons.forEach((b) => (b.disabled = isLoading));
  if (isLoading) setStatus(text);
}

// ---- Event listeners ----
document.getElementById("loadAllBtn").addEventListener("click", loadAllUsers);
document.getElementById("loadOneBtn").addEventListener("click", loadOneUser);
document.getElementById("errorBtn").addEventListener("click", testError);
