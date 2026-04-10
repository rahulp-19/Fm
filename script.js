// Typewriter
const text = "Dear Mona 🐰🌸, You are as soft as a bunny and as beautiful as flowers. This little garden is just for you 💖";
let i = 0;

function typeWriter() {
    if (i < text.length) {
        document.getElementById("typewriter").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 35);
    }
}
typeWriter();

// Gift
function openGift() {
    document.getElementById("giftBox").classList.remove("hidden");
}

// Floating elements
const items = ["🌸","🌷","🐰","🍃","💖"];

setInterval(() => {
    let el = document.createElement("div");
    el.className = "float";
    el.innerHTML = items[Math.floor(Math.random() * items.length)];

    el.style.left = Math.random() * 100 + "vw";
    el.style.fontSize = (Math.random() * 18 + 14) + "px";

    document.body.appendChild(el);

    setTimeout(() => el.remove(), 6000);
}, 500);
