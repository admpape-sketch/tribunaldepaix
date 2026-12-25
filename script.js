document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Merci pour votre message. Le secrétariat du Tribunal de Paix de Saint-Louis du Sud vous répondra dans les plus brefs délais.");
            contactForm.reset();
        });
    }

    const demandeForm = document.getElementById("demandeForm");
    if (demandeForm) {
        demandeForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const nom = document.getElementById("d-nom").value;
            const typePiece = document.getElementById("d-type").value;
            alert(`Merci ${nom}. Votre demande pour "${typePiece}" a été enregistrée. Veuillez vous présenter au greffe avec une pièce d'identité valide.`);
            demandeForm.reset();
        });
    }
});
