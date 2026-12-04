document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");
    const status = document.getElementById("formStatus");

    if (form && status) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            status.textContent =
                "Thank you! Your message has been submitted successfully.";

            form.reset();
        });
    }
});
