
let hamburgerIcon = document.getElementById("menu");
let navBarUl = document.querySelector(".navBar ul");

hamburgerIcon.addEventListener("click", function() {
    if (navBarUl.style.display === "block") {
        navBarUl.style.display = "none";
    } else {
        navBarUl.style.display = "block";
    }

});