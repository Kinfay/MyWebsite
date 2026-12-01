
// Welcome message
window.addEventListener("load", function () {
    console.log("Welcome to Kinfe's Website!");
});

// Button interaction
const exploreButton = document.querySelector(".btn");

exploreButton.addEventListener("click", function () {
    alert("Welcome to my website! Thank you for visiting.");
});

// Navigation message
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        console.log("You clicked: " + link.textContent);
    });
});
