let donor = null;
let recipient = null;
let score = 0;

const bloodBtns = document.querySelectorAll(".blood-btn");
const resultBox = document.getElementById("result");
const scoreBox = document.getElementById("score");
const bloodFill = document.getElementById("bloodFill");
const antibodyArea = document.getElementById("antibodyArea");

// επιλογή δότη/αποδέκτη
bloodBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const type = btn.dataset.type;
        const group = btn.dataset.group;

        // καθάρισμα active ανά κατηγορία
        document
            .querySelectorAll(`button[data-type='${type}']`)
            .forEach(b => b.classList.remove("active"));

        btn.classList.add("active");

        if (type === "donor") donor = group;
        else recipient = group;
    });
});

document.getElementById("checkBtn").addEventListener("click", () => {
    if (!donor || !recipient) {
        showMessage("Επίλεξε δότη και αποδέκτη!", false);
        return;
    }

    const isSafe = checkCompatibility(donor, recipient);

    animateBlood(isSafe);

    if (isSafe) {
        showMessage("Ασφαλής μετάγγιση!", true);
        score++;
    } else {
        showMessage("ΜΗ ασφαλής μετάγγιση – προκύπτει συγκόλληση!", false);
        score--;
    }

    scoreBox.textContent = score;
});

/* ===============================
   ABO + Rh συμβατότητα
================================ */
function checkCompatibility(d, r) {

    const abo = {
        "O": ["O", "A", "B", "AB"],
        "A": ["A", "AB"],
        "B": ["B", "AB"],
        "AB": ["AB"]
    };

    const [dABO, dRh] = splitType(d);
    const [rABO, rRh] = splitType(r);

    const aboOk = abo[dABO].includes(rABO);
    const rhOk = (dRh === "+" || (dRh === "-" && rRh === "-"));

    return aboOk && rhOk;
}

function splitType(t) {
    return t.length === 3 ? [t.slice(0, 2), t[2]] : [t[0], t[1]];
}

/* ===============================
   Animation: safe vs unsafe
================================ */
function animateBlood(isSafe) {
    bloodFill.style.width = "0%";
    antibodyArea.innerHTML = "";

    setTimeout(() => {
        bloodFill.style.width = "100%";
    }, 50);

    if (!isSafe) {
        spawnAntibodies();
        spawnClots();
    }
}

function spawnAntibodies() {
    for (let i = 0; i < 10; i++) {
        const dot = document.createElement("div");
        dot.className = "antibody";
        dot.style.left = `${Math.random() * 90}%`;
        dot.style.top = `${Math.random() * 20}px`;
        antibodyArea.appendChild(dot);
    }
}

function spawnClots() {
    for (let i = 0; i < 6; i++) {
        const clot = document.createElement("div");
        clot.className = "clot";

        clot.style.left = (30 + Math.random() * 220) + "px";
        clot.style.top = (10 + Math.random() * 30) + "px";

        document.querySelector(".tube").appendChild(clot);

        setTimeout(() => clot.remove(), 3000);
    }
}

/* ===============================
   UI message
================================ */
function showMessage(msg, ok) {
    resultBox.style.display = "block";
    resultBox.textContent = msg;

    resultBox.classList.remove("ok", "bad");
    resultBox.classList.add(ok ? "ok" : "bad");
}
