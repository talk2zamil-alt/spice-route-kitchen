// Put the current year into the footer
const yearElement = document.getElementById("year");
yearElement.textContent = new Date().getFullYear();

// Mobile menu: open and close
const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.getElementById("main-nav");

menuButton.addEventListener("click", function () {
  const isOpen = mainNav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", isOpen);
});
// Close the mobile menu after a link is tapped
const navLinks = mainNav.querySelectorAll("a");

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    mainNav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Close the mobile menu with the Escape key
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    mainNav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});
// Menu filter: show one category at a time
const filterButtons = document.querySelectorAll(".filter-button");
const menuGroups = document.querySelectorAll(".menu-group");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const filter = button.dataset.filter;

    filterButtons.forEach(function (other) {
      const isSelected = other === button;
      other.classList.toggle("is-active", isSelected);
      other.setAttribute("aria-pressed", isSelected);
    });

    menuGroups.forEach(function (group) {
      const matches = filter === "all" || group.dataset.category === filter;
      group.classList.toggle("is-hidden", !matches);
    });
  });
});

// Booking form: block past dates
const dateInput = document.getElementById("booking-date");
const today = new Date();
const todayYear = today.getFullYear();
const todayMonth = String(today.getMonth() + 1).padStart(2, "0");
const todayDay = String(today.getDate()).padStart(2, "0");
dateInput.min = todayYear + "-" + todayMonth + "-" + todayDay;

// Booking form: check the details, then open WhatsApp
const reserveForm = document.getElementById("reserve-form");
const formMessage = document.getElementById("form-message");
const restaurantWhatsApp = "2340000000000"; // placeholder, not a real number

reserveForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("guest-name").value.trim();
  const phone = document.getElementById("guest-phone").value.trim();
  const date = document.getElementById("booking-date").value;
  const time = document.getElementById("booking-time").value;
  const guests = document.getElementById("party-size").value;
  const notes = document.getElementById("booking-notes").value.trim();

  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 14) {
    formMessage.textContent = "Please enter a valid phone number.";
    return;
  }

  let message =
    "Hello Spice Route Kitchen, I would like to book a table.\n" +
    "Name: " + name + "\n" +
    "Phone: " + phone + "\n" +
    "Date: " + date + "\n" +
    "Time: " + time + "\n" +
    "Guests: " + guests;

  if (notes) {
    message += "\nNotes: " + notes;
  }

  const url = "https://wa.me/" + restaurantWhatsApp + "?text=" + encodeURIComponent(message);
  formMessage.textContent = "Opening WhatsApp with your details...";
  window.open(url, "_blank", "noopener");
});
// Events button: open WhatsApp with an enquiry message
const eventsButton = document.getElementById("events-whatsapp");
const enquiryMessage = "Hello Spice Route Kitchen, I would like to enquire about private dining or an event.";

eventsButton.href = "https://wa.me/" + restaurantWhatsApp + "?text=" + encodeURIComponent(enquiryMessage);
eventsButton.target = "_blank";
eventsButton.rel = "noopener";

// Contact button: open WhatsApp with a general question
const contactButton = document.getElementById("contact-whatsapp");
const contactMessage = "Hello Spice Route Kitchen, I have a question.";

contactButton.href = "https://wa.me/" + restaurantWhatsApp + "?text=" + encodeURIComponent(contactMessage);
contactButton.target = "_blank";
contactButton.rel = "noopener";

// Open now / Closed now badge, using Abuja time
const openStatus = document.getElementById("open-status");

function getAbujaNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lagos",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(new Date());

  const lookup = {};
  parts.forEach(function (part) {
    lookup[part.type] = part.value;
  });

  return {
    day: lookup.weekday,
    minutes: Number(lookup.hour) * 60 + Number(lookup.minute)
  };
}

function isOpenNow() {
  const now = getAbujaNow();
  const isWeekend = now.day === "Sat" || now.day === "Sun";
  const opens = isWeekend ? 10 * 60 : 12 * 60;
  const closes = isWeekend ? 23 * 60 : 22 * 60;
  return now.minutes >= opens && now.minutes < closes;
}

if (openStatus) {
  const open = isOpenNow();
  openStatus.textContent = open ? "Open now" : "Closed now";
  openStatus.classList.toggle("is-open-now", open);
}