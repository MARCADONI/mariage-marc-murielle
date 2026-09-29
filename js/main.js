const musicButton =
    document.getElementById("musicButton");

const weddingMusic =
    document.getElementById("weddingMusic");

const musicText =
    document.getElementById("musicText");

const musicIcon =
    document.getElementById("musicIcon");


let musicPlaying = false;


musicButton.addEventListener(
    "click",
    async () => {

        if (!musicPlaying) {

            try {

                await weddingMusic.play();

                musicPlaying = true;

                musicText.textContent =
                    "METTRE EN PAUSE";

                musicIcon.textContent =
                    "Ⅱ";

                musicButton.classList.add(
                    "playing"
                );

            } catch (error) {

                console.log(
                    "Lecture audio impossible :",
                    error
                );

            }

        } else {

            weddingMusic.pause();

            musicPlaying = false;

            musicText.textContent =
                "JOUER LA MUSIQUE";

            musicIcon.textContent =
                "▶";

            musicButton.classList.remove(
                "playing"
            );

        }

    }
);

/* =========================================================
   ANIMATIONS AU DÉFILEMENT
========================================================= */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.15
        }

    );


revealElements.forEach((element) => {

    revealObserver.observe(element);

});