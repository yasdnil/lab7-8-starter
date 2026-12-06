// Part B: Change the heading.
const pageTitle = document.querySelector("#pageTitle");

pageTitle.textContent = "Lindsay's Campus Cafe";


// Hide and show the welcome note
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

noteBtn.addEventListener("click", () => {
  const isHidden = note.classList.toggle("d-none");

  noteBtn.textContent = isHidden ? "Show note" : "Hide note";

  noteBtn.setAttribute("aria-expanded", !isHidden);
});


// Switch between light and dark mode
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
  const root = document.documentElement;

  const goDark = root.getAttribute("data-bs-theme") !== "dark";

  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");

  themeBtn.textContent = goDark ? "Light mode" : "Dark mode";

  themeBtn.setAttribute("aria-pressed", goDark);
});


// Part C: Return a label based on the item price.
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  } else {
    return "$" + price;
  }
}


// Create the HTML for one menu card
function cardHTML(item) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <div class="card h-100">
        <div class="card-body d-flex flex-column">

          <h3 class="card-title">${item.title}</h3>

          <p>${item.category} · ${priceLabel(item.price)}</p>

          <button type="button"
            class="btn-solid theme-primary mt-auto save-btn"
            data-id="${item.id}"
            aria-pressed="false">
            Save
          </button>

        </div>
      </div>
    </div>
  `;
}


// Generate all menu cards from the array.
const tourList = document.querySelector("#tourList");

tourList.innerHTML = items.map(cardHTML).join("");


// Store saved item IDs and select the counter.
const savedIds = [];

const savedCount = document.querySelector("#savedCount");


// Handle all Save buttons using one event listener.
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
