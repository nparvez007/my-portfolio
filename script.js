const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if (menuBtn && navMenu) {
   function closeMenu() {
      navMenu.classList.remove("active");
      menuBtn.classList.remove("active");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-label", "Open navigation menu");
   }

   menuBtn.addEventListener("click", function () {
      const isOpen = navMenu.classList.toggle("active");
      menuBtn.classList.toggle("active", isOpen);
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      menuBtn.setAttribute(
         "aria-label",
         isOpen ? "Close navigation menu" : "Open navigation menu"
      );
   });

   // Close menu after clicking a navigation link
   const navLinks = navMenu.querySelectorAll("a");
   navLinks.forEach(function (link) {
      link.addEventListener("click", closeMenu);
   });

   // Close menu with Escape key
   document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navMenu.classList.contains("active")) {
         closeMenu();
         menuBtn.focus();
      }
   });
}