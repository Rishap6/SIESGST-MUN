// Countdown Timer (Example Date - Change Later)
const countdownElement = document.getElementById("countdown");

const eventDate = new Date("March 15, 2026 09:00:00").getTime();

const timer = setInterval(() => {

    const now = new Date().getTime();
    const distance = eventDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);

    countdownElement.innerHTML =
        `${days} Days ${hours} Hours ${minutes} Minutes`;

    if (distance < 0) {
        clearInterval(timer);
        countdownElement.innerHTML = "Event Started!";
    }

}, 1000);


// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({
                behavior: "smooth"
            });
    });
});
