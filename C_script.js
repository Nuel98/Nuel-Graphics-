// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", function () {

    // Get the form and status message elements
    const form = document.getElementById("contact-form");
    const statusMessage = document.getElementById("status-message");

    // Only run if the form exists on this page
    if (!form) return;

    form.addEventListener("submit", function(event) {
        event.preventDefault(); // Prevent default form submission

        // Send form using EmailJS
        emailjs.sendForm("service_7vlq7a5", "template_n7a6ssc", this)
        .then(function() {
            // Success
            if (statusMessage) {
                statusMessage.innerHTML = "Message sent successfully!";
                statusMessage.style.color = "green";
            }
            form.reset();
        }, function(error) {
            // Error
            if (statusMessage) {
                statusMessage.innerHTML = "Failed to send message. Please try again.";
                statusMessage.style.color = "red";
            }
            console.error("EmailJS error:", error);
        });
    });

});