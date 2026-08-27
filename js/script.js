const navToggler = document.querySelector(".nav_toggler");
const navLinks = document.querySelector(".nav_links");
const navBtn = document.querySelector(".nav_btn");

navToggler.addEventListener("click", function (event) {
    event.preventDefault();

    navLinks.classList.add("active");
    navBtn.classList.add("active");

    /* Hide hamburger */
    navToggler.style.display = "none";
});


/* Close menu when clicking outside */

document.addEventListener("click", function (event) {

    const clickedInsideNav = event.target.closest(".nav_bar");

    if (!clickedInsideNav) {

        navLinks.classList.remove("active");
        navBtn.classList.remove("active");

        /* Show hamburger again */
        navToggler.style.display = "block";
    }

});