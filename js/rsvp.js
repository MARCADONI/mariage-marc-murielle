const rsvpForm = document.getElementById("rsvpForm");

const attendanceRadios =
    document.querySelectorAll(
        'input[name="attendance"]'
    );

const attendanceDetails =
    document.getElementById(
        "attendanceDetails"
    );

const rsvpSuccess =
    document.getElementById(
        "rsvpSuccess"
    );


/* ================================================
   PRÉSENCE OUI / NON
================================================ */

attendanceRadios.forEach((radio) => {

    radio.addEventListener(
        "change",
        function () {

            if (this.value === "oui") {

                attendanceDetails.style.display =
                    "block";

            } else {

                attendanceDetails.style.display =
                    "none";

            }

        }
    );

});


/* ================================================
   ENVOI DU FORMULAIRE
================================================ */

rsvpForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const formData =
            new FormData(rsvpForm);


        const response = {

            attendance:
                formData.get("attendance"),

            name:
                formData.get("guestName"),

            guestCount:
                formData.get("guestCount"),

            companions:
                formData.get("companionName"),

            dietary:
                formData.get("dietary"),

            message:
                formData.get("guestMessage")

        };


        console.log(
            "Réponse RSVP :",
            response
        );


        /* Cache les champs */

        const formElements =
            rsvpForm.querySelectorAll(
                ".form-group, .rsvp-submit-container"
            );


        formElements.forEach(
            (element) => {

                element.style.display =
                    "none";

            }
        );


        /* Affiche confirmation */

        rsvpSuccess.classList.add(
            "show"
        );


        /* Remonte légèrement */

        rsvpSuccess.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }
);