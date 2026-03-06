async function loadNavbar() {
  const res = await fetch("navbar.html");
  const html = await res.text();
  document.getElementById("navbar-container").innerHTML = html;

  initNavbarLogic();
}

function initNavbarLogic() {
  const navItems = document.querySelectorAll(".nav-item");
  const circle = document.getElementById("navCircle");

  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  navItems.forEach((item, index) => {
    const href = item.dataset.href;

    if (href === currentPage) {
      item.classList.add("active");
      moveCircle(item, circle);
    }

    item.addEventListener("click", () => {
      window.location.href = href;
    });
  });
}

function moveCircle(element, circle) {
  const rect = element.getBoundingClientRect();
  const parentRect = element.parentElement.getBoundingClientRect();

  const left = rect.left - parentRect.left + (rect.width / 2) - 25;
  circle.style.left = left + "px";
}

document.addEventListener("DOMContentLoaded", loadNavbar);