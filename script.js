document.getElementById("year").textContent = new Date().getFullYear();

const headerLinks = document.querySelectorAll('a[href^="#"]');
headerLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth" });
  });
});
