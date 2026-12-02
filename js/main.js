// Lab 7: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.

// AI use: ChatGPT helped draft and check this JavaScript against the Week 10 and 11 lecture activities for main.js. I reviewed the code and tested each feature(s) in Live Server.

// PART B: CHANGE THE PAGE
// Part B: Change the heading using the DOM.
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe: Explore the Menu";

const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");
const themeBtn = document.querySelector("#themeBtn");

// Hide or show the note and keep its accessible button state updated.
noteBtn.addEventListener("click", () => {
  const isHidden = note.classList.toggle("d-none");
  noteBtn.textContent = isHidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", !isHidden);
});

// Switch Bootstrap 6 between light and dark themes.
themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";
  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", goDark);
});

// PART C: CARDS FROM THE ARRAY
// Part C: Keep saved ids outside the rendering function so they persist.
const savedIds = [];
const savedCount = document.querySelector("#savedCount");
const tourList = document.querySelector("#tourList");
const count = document.querySelector("#count");
let activeCategory = "All";
let query = "";

// Show a friendly price label based on the item's price.
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  }
  return "$" + price;
}

// Turn one trusted cafe item object into a responsive Bootstrap 6 card.
function cardHTML(item) {
  const isSaved = savedIds.includes(item.id);
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <article class="card h-100">
        <div class="card-body d-flex flex-column">
          <h2 class="card-title h5">${item.title}</h2>
          <p>${item.category} · ${priceLabel(item.price)}</p>
          <button type="button" class="btn-solid theme-primary mt-auto save-btn${isSaved ? " is-saved" : ""}"
            data-id="${item.id}" aria-pressed="${isSaved}">${isSaved ? "Saved" : "Save"}</button>
        </div>
      </article>
    </div>`;
}

// Draw cards from data and announce the number of results.
function renderItems(list) {
  if (list.length === 0) {
    tourList.innerHTML = "<p>No items match your search.</p>";
  } else {
    // Only our own fixed items array is inserted as HTML, never visitor input.
    tourList.innerHTML = list.map(cardHTML).join("");
  }
  count.textContent = `Showing ${list.length} of ${items.length} items`;
}

// PART D: FILTER AND SEARCH
// Part D: Combine category and search filtering in a single update.
function update() {
  const shown = items.filter(item =>
    (activeCategory === "All" || item.category === activeCategory) &&
    item.title.toLowerCase().includes(query)
  );
  renderItems(shown);
}

// One listener handles Save clicks even after cards are redrawn.
tourList.addEventListener("click", event => {
  const btn = event.target.closest(".save-btn");
  if (!btn) return;

  const id = Number(btn.dataset.id);
  const isSaved = btn.classList.toggle("is-saved");
  btn.textContent = isSaved ? "Saved" : "Save";
  btn.setAttribute("aria-pressed", isSaved);

  if (isSaved) {
    savedIds.push(id);
  } else {
    savedIds.splice(savedIds.indexOf(id), 1);
  }
  savedCount.textContent = savedIds.length;
});

// Change the active category, then redraw matching cards.
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.category;
    document.querySelectorAll(".filter-btn").forEach(otherBtn => {
      const isActive = otherBtn === btn;
      otherBtn.classList.toggle("is-active", isActive);
      otherBtn.setAttribute("aria-pressed", isActive);
    });
    update();
  });
});

// Search every time the visitor types, ignoring capitalization.
const searchBox = document.querySelector("#searchBox");
searchBox.addEventListener("input", event => {
  query = event.target.value.toLowerCase();
  update();
});

// Show all cafe items when the page first loads.
update();