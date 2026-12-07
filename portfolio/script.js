
// ======================================
// GOWSHIK VIGNESH - PERSONAL PORTFOLIO
// ======================================


// FEATURE 1: MOBILE NAVIGATION MENU

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");


// Open and close the navigation menu

menuBtn.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});


// Close menu when clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

    });

});



// FEATURE 2: DARK MODE AND LIGHT MODE

const themeBtn = document.getElementById("themeBtn");


// Change website theme when button is clicked

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");


    // Check whether dark mode is enabled

    if (document.body.classList.contains("dark-mode")) {

        themeBtn.textContent = "☀️";

    }

    else {

        themeBtn.textContent = "🌙";

    }

});



// FEATURE 3: DISPLAY CURRENT YEAR

const yearElement = document.getElementById("year");


// Automatically get the current year

yearElement.textContent = new Date().getFullYear();



// FEATURE 4: SMOOTH NAVIGATION

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        console.log("Navigation link clicked: " + link.textContent);

    });

});
