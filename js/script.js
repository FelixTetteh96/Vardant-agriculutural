// importing of the toggle icons

const navLinks = document.getElementById("navlinks");
const menuToggle = document.getElementById("menuIcon");
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
