document.addEventListener("DOMContentLoaded", function() {

    console.log("Health Checker Website Loaded");

    const button = document.querySelector(".btn");

    if (button) {
        button.addEventListener("click", function() {
            console.log("Opening Health Checker Application");
        });
    }

});
