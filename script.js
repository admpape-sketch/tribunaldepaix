document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Merci pour votre message. Le secrétariat du Tribunal de Paix de Saint-Louis du Sud vous répondra dans les plus brefs délais.");
            contactForm.reset();
        });
    }
});
