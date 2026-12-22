// Guest name: index.html?guest=ስም
const guest = new URLSearchParams(location.search).get("guest");
if (guest) document.getElementById("guestName").textContent = " " + guest + " ";

// Scroll progress
addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    document.getElementById("progress").style.transform = `scaleX(${scrollY / max})`;
}, { passive: true });

// Gentle reveal
const seen = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("seen"); seen.unobserve(e.target); }
}));
document.querySelectorAll(".section h2, .main-couple-photo, .slider, .location-card, .thankyou-frame")
    .forEach(el => { el.classList.add("reveal"); seen.observe(el); });

// Falling gold dust
const canvas = document.getElementById("goldDust"), ctx = canvas.getContext("2d");
function size() { canvas.width = innerWidth; canvas.height = innerHeight; }
size(); addEventListener("resize", size);
const bits = Array.from({ length: 55 }, () => ({
    x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.5, s: .0004 + Math.random() * .001
}));
(function draw(t = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const b of bits) {
        b.y = (b.y + b.s) % 1;
        ctx.globalAlpha = .35 + .5 * Math.abs(Math.sin(t / 600 + b.r * 9));
        ctx.fillStyle = "#f4d98c";
        ctx.beginPath();
        ctx.ellipse(b.x * canvas.width + Math.sin(t / 1500 + b.r * 5) * 20, b.y * canvas.height, b.r, b.r * .6, t / 900 + b.r, 0, 7);
        ctx.fill();
    }
    requestAnimationFrame(draw);
})();

// Auto-play the photo sliders, swipe on phones
["outdoor", "indoor"].forEach(type => {
    let startX = 0, last = 0;
    const box = document.getElementById(type + "Track").parentElement;
    box.addEventListener("touchstart", e => { startX = e.touches[0].clientX; last = Date.now(); }, { passive: true });
    box.addEventListener("touchend", e => {
        const d = e.changedTouches[0].clientX - startX;
        if (Math.abs(d) > 40) moveSlide(type, d < 0 ? 1 : -1);
    });
    setInterval(() => { if (Date.now() - last > 8000) moveSlide(type, 1); }, 4500);
});
