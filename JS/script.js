// Ensure the script runs after the page has fully loaded
document.addEventListener("DOMContentLoaded", function () {
    console.log(" script.js loaded successfully");

    /* SMOOTH SCROLLING FOR NAVBAR LINKS */
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            const targetId = this.getAttribute("href");
            // Ignore if link is just "#"
            if (targetId.length > 1) {
                e.preventDefault();
                document.querySelector(targetId).scrollIntoView({
                    behavior: "smooth"
                });
                console.log(` Smooth scroll to section: ${targetId}`);
            }
        });
    });
    /* CONTACT FORM VALIDATION + SUCCESS MESSAGE */
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault(); // Prevent page refresh
            // Form fields
            const fullName = document.getElementById("fName");
            const email = document.getElementById("email");
            const phoneNo = document.getElementById("phoneNo");
            const message = document.getElementById("message");
            let isValid = true;
            // Full Name Validation
            if (fullName.value.trim() === "") {
                fullName.classList.add("is-invalid");
                isValid = false;
            } else {
                fullName.classList.remove("is-invalid");
            }
            // Email Validation
            if (!email.value.includes("@") || !email.value.includes(".")) {
                email.classList.add("is-invalid");
                isValid = false;
            } else {
                email.classList.remove("is-invalid");
            }
            // Phone Number Validation (Kenyan Format)
            const phonePattern = /^(\+?254|0)?7\d{8}$/;
            if (!phonePattern.test(phoneNo.value.trim())) {
                phoneNo.classList.add("is-invalid");
                isValid = false;
            } else {
                phoneNo.classList.remove("is-invalid");
            }
            // Message Validation
            if (message.value.trim().length < 5) {
                message.classList.add("is-invalid");
                isValid = false;
            } else {
                message.classList.remove("is-invalid");
            }
            if (!isValid) {
                console.log(" Form submission blocked — validation failed.");
                return;
            }
            // If valid, show success message
            const successBox = document.getElementById("contact-message");
            successBox.innerHTML = `<div class="alert alert-success"> Message Sent Successfully!</div>`;
            console.log(" Form submitted successfully!");
            // Reset the form
            contactForm.reset();
            // Remove success message after 3 seconds
            setTimeout(() => {
                successBox.innerHTML = "";
            }, 3000);
        });
    }
});
