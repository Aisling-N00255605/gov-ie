const toggle = document.querySelector("[data-text-size-toggle]");
const root = document.documentElement;

try {
    const saved = localStorage.getItem("text-size");

    if (saved) {
        root.dataset.textSize = saved;
    }
    } catch (e) {
        root.dataset.textSize = "standard";
    }

if (toggle) {
    toggle.addEventListener("click", () => {

    if (root.dataset.textSize === "large") {
    root.dataset.textSize = "extra-large";
    }

    else if (root.dataset.textSize === "extra-large") {
    root.dataset.textSize = "standard";
    }

    else { root.dataset.textSize = "large"; }

    try {
        localStorage.setItem("text-size", root.dataset.textSize);
    } catch (e) {
    
    }

    });
}