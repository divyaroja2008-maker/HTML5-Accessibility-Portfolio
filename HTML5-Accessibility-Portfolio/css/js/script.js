document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            formStatus.textContent =
                "Thank you! Your message has been submitted successfully.";

            contactForm.reset();
        });
    }
});
