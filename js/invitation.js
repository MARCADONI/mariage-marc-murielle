const envelope = document.getElementById("envelope");
const waxSeal = document.getElementById("waxSeal");
const openInstruction = document.getElementById("openInstruction");
const particlesContainer = document.getElementById("particles");

let invitationOpened = false;


/* ==============================
   OUVERTURE DE L'ENVELOPPE
============================== */

function openInvitation() {

    if (invitationOpened) {
        return;
    }

    invitationOpened = true;

    envelope.classList.add("open");

    openInstruction.style.opacity = "0";

    setTimeout(() => {
        openInstruction.style.pointerEvents = "none";
    }, 500);

}


waxSeal.addEventListener(
    "click",
    openInvitation
);

openInstruction.addEventListener(
    "click",
    openInvitation
);


/* ==============================
   PARTICULES DORÉES
============================== */

function createParticle() {

    const particle =
        document.createElement("span");

    particle.classList.add("particle");


    /* Position horizontale */

    particle.style.left =
        Math.random() * 100 + "%";


    /* Taille */

    const size =
        Math.random() * 4 + 2;

    particle.style.width =
        size + "px";

    particle.style.height =
        size + "px";


    /* Durée */

    particle.style.animationDuration =
        Math.random() * 8 + 7 + "s";


    /* Décalage */

    particle.style.animationDelay =
        Math.random() * 5 + "s";


    /* Transparence */

    particle.style.opacity =
        Math.random() * 0.7;


    particlesContainer.appendChild(
        particle
    );


    /* Suppression */

    setTimeout(() => {

        particle.remove();

    }, 16000);

}


/* Création progressive */

setInterval(
    createParticle,
    500
);


/* Premières particules */

for (let i = 0; i < 15; i++) {

    createParticle();

}