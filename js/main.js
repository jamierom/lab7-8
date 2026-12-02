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
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".
// - Draw the cards into #tourList with map and join.
// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.

// PART D: FILTER AND SEARCH
// - Two state variables: activeCategory and query.
// - One update() function: filter the items, draw them, update #count.
// - Category buttons (.filter-btn) set activeCategory, move is-active and aria-pressed.
// - #searchBox (input event) sets query. Ignore capital letters.
// - #count shows "Showing 3 of 8 items". If nothing matches, show a message.
