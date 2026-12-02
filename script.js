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