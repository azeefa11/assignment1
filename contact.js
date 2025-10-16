document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector(".contact-form");
  const messageBox = document.getElementById("form-message");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // Stop form submission

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const msg = form.message.value.trim();

    // Patterns
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9]{10}$/;

    // Reset message box
    messageBox.style.display = "none";
    messageBox.textContent = "";
    messageBox.className = "form-message";

    // Validation checks
    if (!name || !email || !phone || !msg) {
      showMessage("⚠️ Please fill in all fields.", "error");
      return;
    }

    if (!emailPattern.test(email)) {
      showMessage("📧 Please enter a valid email address.", "error");
      return;
    }

    if (!phonePattern.test(phone)) {
      showMessage("Please enter a valid 10-digit phone number.", "error");
      return;
    }

    // If valid
    showMessage("Your message was sent successfully — thank you!", "success");
    form.reset();
  });

  function showMessage(text, type) {
    messageBox.textContent = text;
    messageBox.style.display = "block";
    if (type === "success") {
      messageBox.classList.add("success");
    } else {
      messageBox.classList.add("error");
    }
  }
});
