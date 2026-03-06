document.addEventListener("DOMContentLoaded", function () {

    // Highlight current nav page
    const links = document.querySelectorAll("nav a");
    let currentPage = window.location.pathname.split("/").pop();

    if (currentPage === "") {
        currentPage = "main.html";
    }

    links.forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });


    // Email modal open
    const emailBtn = document.getElementById("emailBtn");

    if (emailBtn) {
        emailBtn.addEventListener("click", function (e) {
            e.preventDefault();

            const modal = document.getElementById("email-modal");
            modal.style.display = "flex";
        });
    }


    // Secret click easter egg (background change)
    const secret = document.getElementById("secret");

    if (secret) {
        secret.addEventListener("click", function () {

            document.body.style.backgroundImage = "url('images/secret_bacon.jpg')";
            document.body.style.backgroundSize = "cover";
            document.body.style.backgroundPosition = "center";
            document.body.style.backgroundAttachment = "fixed";

        });
    }

});


// Keyboard easter egg (1337)
let typedKeys = "";

document.addEventListener("keydown", function (event) {

    typedKeys += event.key;

    // Keep last 4 characters
    if (typedKeys.length > 4) {
        typedKeys = typedKeys.slice(-4);
    }

    if (typedKeys === "1337") {
        const modal = document.getElementById("easter-modal");
        modal.style.display = "flex";
        typedKeys = "";
    }

});


// Modal closing logic
document.addEventListener("click", function (event) {

    // Close button clicked
    if (event.target.classList.contains("close-btn")) {
        const modal = event.target.closest(".modal");
        if (modal) {
            modal.style.display = "none";
        }
    }

    // Click outside modal-content
    if (event.target.classList.contains("modal")) {
        event.target.style.display = "none";
    }

});