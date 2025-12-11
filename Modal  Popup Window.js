const modal = document.getElementById("modal");
const openBtn = document.getElementById("openModalBtn");
const closeBtn = document.querySelector(".close");
const form = document.getElementById("contactForm");
const formContainer = document.getElementById("formContainer");
const thankYouMessage = document.getElementById("thankYouMessage");
const userMessage = document.getElementById("userMessage");

// Open modal
openBtn.addEventListener("click", () => {
    formContainer.style.display = "block";
    thankYouMessage.style.display = "none";
    modal.style.display = "block";
});

// Close modal
closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

// Close when clicking outside modal content
window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

// Handle form submission
form.addEventListener("submit", function(e) {
    e.preventDefault();
    const messageText = document.getElementById("message").value;

    // Hide form, show thank you message
    formContainer.style.display = "none";
    thankYouMessage.style.display = "block";
    userMessage.textContent = `"${messageText}"`;
});
