// SELECT DAYS
document.querySelectorAll(".day").forEach((day) => {
  day.addEventListener("click", () => {
    day.classList.toggle("active");
  });
});

// TICKETS
const prices = [5, 10, 8];

const tickets = document.querySelectorAll(".ticket");

tickets.forEach((ticket, i) => {
  const plus = ticket.querySelector(".plus");
  const minus = ticket.querySelector(".minus");
  const value = ticket.querySelector(".value");

  plus.addEventListener("click", () => {
    if (value.textContent < 5) {
      value.textContent++;
      updateTotal();
    }
  });

  minus.addEventListener("click", () => {
    if (value.textContent > 0) {
      value.textContent--;
      updateTotal();
    }
  });
});

function updateTotal() {
  let total = 0;
  tickets.forEach((ticket, i) => {
    const val = ticket.querySelector(".value").textContent;
    total += val * prices[i];
  });
  document.getElementById("total").textContent = total;
}

// CANCEL
document.getElementById("cancel").addEventListener("click", () => {
  document.getElementById("form").reset();

  document.querySelectorAll(".value").forEach((v) => (v.textContent = 0));
  document
    .querySelectorAll(".day")
    .forEach((d) => d.classList.remove("active"));

  updateTotal();
});

// SEND
document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault();
  document.querySelector(".container").style.display = "none";
  document.querySelector(".thankyou").classList.remove("hidden");
});

// BACK TO FORM BUTTON
document.getElementById("back-to-form").addEventListener("click", () => {
  document.querySelector(".thankyou").classList.add("hidden");
  document.querySelector(".container").style.display = "block";
});
var rellax = new Rellax(".rellax");
