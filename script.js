const toggleBtn = document.getElementById("darkModeBtn");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
    counter.innerText = "0";

    const updateCounter = () => {
        const target = +counter.getAttribute("data-target");
        const current = +counter.innerText;

        const increment = target / 100;

        if(current < target){
            counter.innerText = `${Math.ceil(current + increment)}`;
            setTimeout(updateCounter,20);
        } else {
            counter.innerText = target;
        }
    };

    updateCounter();
});

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    if(navLinks.classList.contains("active")){

        menuToggle.style.display = "none";

    }
});

const closeBtn = document.getElementById("closeBtn");

closeBtn.addEventListener("click", () => {

    navLinks.classList.remove("active");

    menuToggle.style.display = "block";

});
