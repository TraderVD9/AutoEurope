document.addEventListener("DOMContentLoaded", function () {
  // Burger menu
  var burger = document.querySelector(".burger");
  var navList = document.querySelector(".navbar ul");

  if (burger) {
    burger.addEventListener("click", function () {
      navList.classList.toggle("active");
    });
  }

  // Close menu on link click
  document.querySelectorAll(".navbar a").forEach(function (link) {
    link.addEventListener("click", function () {
      navList.classList.remove("active");
    });
  });

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var targetId = this.getAttribute("href");
      if (targetId === "#") return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var offset = document.querySelector(".site-header").offsetHeight;
        var top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: top, behavior: "smooth" });
      }
    });
  });

  // Form handler
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.querySelector("#name").value.trim();
      var phone = form.querySelector("#phone").value.trim();

      if (!name || !phone) return;

      var btn = form.querySelector("button");
      btn.textContent = "Отправлено!";
      btn.style.backgroundColor = "#28a745";
      btn.disabled = true;

      setTimeout(function () {
        btn.textContent = "Отправить заявку";
        btn.style.backgroundColor = "";
        btn.disabled = false;
        form.reset();
      }, 3000);
    });
  }

  // Header background on scroll
  var header = document.querySelector(".site-header");
  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      header.style.background = "rgba(27, 42, 65, 0.98)";
    } else {
      header.style.background = "rgba(27, 42, 65, 0.97)";
    }
  });
});
