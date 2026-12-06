
const results = document.querySelector("#results");

// Display results on the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1 : Variables and template strings
const studentName = "Lindsay Abigail Karyadi";
const city = "Mississauga, Ontario";

let visits = 0;
visits = visits + 1;

show(`Hello, ${studentName} from ${city}. Visits: ${visits}.`);


// Task 2 : Function and conditional statements.
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  } else {
    return "Senior";
  }
}

show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);


// Task 3 : Array and loop.
const places = [
  "Jakarta",
  "Toronto",
  "New York",
  "Singapore",
  "Sydney"
];

show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);

for (const place of places) {
  show(place);
}


// Task 4 : Array of objects.
const cafeItems = [
  { title: "Matcha Latte", category: "Drinks", price: 4 },
  { title: "Croissant Imported from France", category: "Snacks", price: 3 },
  { title: "Smart Sandwich", category: "Meals", price: 8 },
  { title: "Super Salad", category: "Meals", price: 7 }
];

for (const item of cafeItems) {
  show(`${item.title}: $${item.price}`);
}


// Task 5 : Calculate the total price.
function totalPrice(items) {
  let total = 0;

  for (const item of items) {
    total = total + item.price;
  }

  return total;
}

show(`Total price: $${totalPrice(cafeItems)}`);
