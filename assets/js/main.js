var menuBtn = document.getElementById("menu-btn");
var nav = document.getElementById("nav");
var navLinks = document.querySelectorAll("#nav a");
var topBtn = document.getElementById("top-btn");

// mobile menu
menuBtn.addEventListener("click", function () {
  nav.classList.toggle("open");
});

for (var i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    nav.classList.remove("open");
  });
}

// portfolio filter
var filterButtons = document.querySelectorAll(".filters button");
var projects = document.querySelectorAll(".project");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    var type = button.getAttribute("data-filter");

    filterButtons.forEach(function (b) {
      b.classList.remove("active");
    });
    button.classList.add("active");

    projects.forEach(function (project) {
      if (type === "all" || project.getAttribute("data-type") === type) {
        project.style.display = "block";
      } else {
        project.style.display = "none";
      }
    });
  });
});

// scroll: back to top button and active nav link
window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    topBtn.classList.add("show");
  } else {
    topBtn.classList.remove("show");
  }

  navLinks.forEach(function (link) {
    var section = document.querySelector(link.getAttribute("href"));
    var position = window.scrollY + 120;

    if (position >= section.offsetTop && position < section.offsetTop + section.offsetHeight) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
});