
/* =====================================================
   RSVP - MARIAGE MARC & MURIELLE
   Enregistrement dans Google Sheets
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    // 1. ÉLÉMENTS HTML

    const rsvpForm = document.getElementById("rsvpForm");

    const attendanceRadios = document.querySelectorAll(
        'input[name="attendance"]'
    );

    const attendanceDetails = document.getElementById(
        "attendanceDetails"
    );

    const rsvpSuccess = document.getElementById(
        "rsvpSuccess"
    );

    if (!rsvpForm || !attendanceDetails || !rsvpSuccess) {
        console.error("Éléments RSVP introuvables.");
        return;
    }

    const submitButton = rsvpForm.querySelector(
        ".rsvp-submit"
    );
    let isSubmitting = false;
    // 2. NOUVELLE URL GOOGLE APPS SCRIPT

    const SCRIPT_URL =
        "https://script.google.com/macros/s/AKfycby-QAg5Hb1eukUZpeR9TeHmtSOYC0SmVlXdN7plhk-T6PRTEcw1r9wowio4GKMXbDmr/exec";

    // 3. AFFICHAGE DES CHAMPS SELON LA PRÉSENCE

    function updateAttendance() {

        const selected = rsvpForm.querySelector(
            'input[name="attendance"]:checked'
        );

        const isAttending =
            selected && selected.value === "oui";

        attendanceDetails.style.display =
            isAttending ? "block" : "none";

        attendanceDetails
            .querySelectorAll("input, select, textarea")
            .forEach((field) => {
                field.disabled = !isAttending;
            });
    }

    attendanceRadios.forEach((radio) => {
        radio.addEventListener("change", updateAttendance);
    });

    updateAttendance();

    // 4. ENVOI DU FORMULAIRE

    rsvpForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        if (isSubmitting) {
            return;
        }

        if (!rsvpForm.reportValidity()) {
            return;
        }

        isSubmitting = true;

        if (!rsvpForm.reportValidity()) {
            return;
        }

        const formData = new FormData(rsvpForm);

        const attendance = String(
            formData.get("attendance") || ""
        );

        const name = String(
            formData.get("guestName") || ""
        ).trim();

        if (!name || !["oui", "non"].includes(attendance)) {
            alert("Veuillez renseigner votre nom et votre présence.");
            return;
        }

        // 5. PRÉPARATION DES DONNÉES

        const data = new URLSearchParams();

        data.append("name", name);
        data.append("attendance", attendance);

        data.append(
            "guestCount",
            attendance === "oui"
                ? String(formData.get("guestCount") || "1")
                : ""
        );

        data.append(
            "companions",
            attendance === "oui"
                ? String(formData.get("companionName") || "")
                : ""
        );

        data.append(
            "dietary",
            attendance === "oui"
                ? String(formData.get("dietary") || "")
                : ""
        );

        data.append(
            "message",
            String(formData.get("guestMessage") || "")
        );

        // 6. DÉSACTIVER LE BOUTON

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "ENVOI EN COURS...";
        }

        try {

            // 7. ENVOI VERS GOOGLE SHEETS

            await fetch(SCRIPT_URL, {
                method: "POST",
                mode: "no-cors",
                headers: {
                    "Content-Type":
                        "application/x-www-form-urlencoded"
                },
                body: data.toString()
            });

            console.log(
                "Requête RSVP envoyée vers Apps Script."
            );

            /*
             IMPORTANT :
             no-cors ne permet pas de vérifier
             que la réponse a été enregistrée.
             Nous affichons donc un accusé d'envoi.
            */

            // 8. MASQUER LES CHAMPS

            const formElements = rsvpForm.querySelectorAll(
                ".form-group, .rsvp-submit-container"
            );

            formElements.forEach((element) => {
                element.style.display = "none";
            });

            // 9. AFFICHER LE MESSAGE

            const successTitle = rsvpSuccess.querySelector("h3");
            const successText = rsvpSuccess.querySelector("p");

            if (successTitle) {
                successTitle.textContent = "Merci !";
            }

            if (successText) {
                successText.textContent =
                    "Votre réponse a été envoyée. Merci de votre participation !";
            }

            rsvpSuccess.classList.add("show");

            rsvpSuccess.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        } 
        catch (error) {

        console.error("Erreur lors de l'envoi RSVP :", error);

        alert(
            "Nous n'avons pas pu transmettre votre réponse. " +
            "Vérifiez votre connexion Internet et réessayez."
        );

    // Les champs restent visibles pour permettre un nouvel essai.

} 
        finally {

            isSubmitting = false;

            // 10. RÉACTIVER LE BOUTON

            if (submitButton) {
                submitButton.disabled = false;

                submitButton.innerHTML = `
                    <span>CONFIRMER MA PRÉSENCE</span>
                    <span class="submit-heart">♥</span>
                `;
            }
        }
    });
});
