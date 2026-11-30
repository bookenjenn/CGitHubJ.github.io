

class Main {

    constructor() {
        const navToggle = document.getElementById("nav-items-toggle");
        const navbarItems = document.getElementById("nav-items");
        navToggle.addEventListener("click", () => {
            const isHidden = navbarItems.classList.toggle("is-hidden");
            navToggle.setAttribute("aria-expanded", String(!isHidden));
        });
    }

}

new Main();
