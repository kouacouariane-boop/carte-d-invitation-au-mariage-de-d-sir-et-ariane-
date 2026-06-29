document.addEventListener("DOMContentLoaded", () => {
    const enveloppe = document.getElementById("enveloppe");
    const pageEnveloppe = document.getElementById("page-enveloppe");
    const contenuPrincipal = document.getElementById("contenu-principal");

    // 1. Clic sur l'enveloppe pour l'ouvrir
    enveloppe.addEventListener("click", () => {
        if (!enveloppe.classList.contains("ouverte")) {
            enveloppe.classList.add("ouverte");

            // Attente des animations (rabat + sortie de la carte)
            setTimeout(() => {
                pageEnveloppe.classList.add("disparaitre");
                contenuPrincipal.classList.add("visible");
                document.body.classList.remove("bloquer-scroll");
            }, 1800); 
        }
    });

    // 2. Animation d'apparition de la page programme au scroll
    const programme = document.querySelector(".animer-au-scroll");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("actif");
            }
        });
    }, { threshold: 0.15 });

    if (programme) observer.observe(programme);
});