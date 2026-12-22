// Welcome message
window.addEventListener("load", function() {
    console.log("Welcome to Gopika's Portfolio!");
});

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(function(link) {
    link.addEventListener('click', function(event) {
        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Button interaction
const aboutButton = document.querySelector(".btn");

aboutButton.addEventListener("click", function() {
    console.log("Welcome to the About Me section!");
});