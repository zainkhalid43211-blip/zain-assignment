/* ===== Task 1: Counter App ===== */
let count = 0;
const countEl = document.getElementById("count");

function updateDisplay() {
  countEl.textContent = count;
}

document.getElementById("increment").addEventListener("click", () => {
  count++;
  updateDisplay();
});

document.getElementById("decrement").addEventListener("click", () => {
  count--;
  updateDisplay();
});

document.getElementById("reset").addEventListener("click", () => {
  count = 0;
  updateDisplay();
});

/* ===== Reusable helper: fetch JSON with error handling ===== */
async function getJSON(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }
  return response.json();
}

/* ===== Task 2: Fetch from local JSON file ===== */
document.getElementById("loadLocal").addEventListener("click", async () => {
  const status = document.getElementById("localStatus");
  const list = document.getElementById("localList");
  status.textContent = "Loading...";
  list.innerHTML = "";

  try {
    const students = await getJSON("data.json");
    students.forEach((s) => {
      const li = document.createElement("li");
      li.textContent = `${s.id}. ${s.name} - ${s.course}`;
      list.appendChild(li);
    });
    status.textContent = "";
  } catch (error) {
    status.textContent = "Failed to load data.json: " + error.message;
  }
});

/* ===== Task 3: Fetch from JSONPlaceholder API ===== */
document.getElementById("loadApi").addEventListener("click", async () => {
  const status = document.getElementById("apiStatus");
  const list = document.getElementById("apiList");
  status.textContent = "Loading...";
  list.innerHTML = "";

  try {
    const posts = await getJSON("https://jsonplaceholder.typicode.com/posts?_limit=5");
    posts.forEach((p) => {
      const li = document.createElement("li");
      li.innerHTML = `<strong>${p.title}</strong><br>${p.body}`;
      list.appendChild(li);
    });
    status.textContent = "";
  } catch (error) {
    status.textContent = "Failed to load posts: " + error.message;
  }
});