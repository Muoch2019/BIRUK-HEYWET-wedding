
// ===========================================
// BIRUK & HIWOT WEDDING INVITATION
// ===========================================

// WEDDING DETAILS
const wedding = {
    date: "2027-01-31",
    startTime: "13:00",
    endTime: "18:00",
    venue: "Addis Ababa, Ethiopia",
    mapLink: "https://maps.app.goo.gl/z5pSEt46QXArxjSaA?g_st=i&utm_campaign=ac-im"
};

// MUSIC ELEMENTS
const music = document.getElementById("weddingMusic");
const musicButton = document.getElementById("musicButton");
const musicLabel = document.getElementById("musicLabel");
const volumeButton = document.getElementById("volumeButton");

// OPEN INVITATION
function openInvitation() {
    document.getElementById("opening").classList.add("hide");

    music.play()
        .then(() => {
            musicButton.textContent = "Ⅱ";
            musicLabel.textContent = "Now playing";
        })
        .catch(() => {
            musicLabel.textContent = "Tap to play our song";
        });
}

// MUSIC PLAYER
musicButton.addEventListener("click", async () => {
    if (music.paused) {
        try {
            await music.play();
        } catch (error) {
            musicLabel.textContent = "Check music file";
            console.error(error);
        }
    } else {
        music.pause();
    }
});

volumeButton.addEventListener("click", () => {
    music.muted = !music.muted;
    volumeButton.textContent = music.muted ? "🔇" : "🔊";
});

music.addEventListener("play", () => {
    musicButton.textContent = "Ⅱ";
    musicLabel.textContent = "Now playing";
});

music.addEventListener("pause", () => {
    musicButton.textContent = "▶";
    musicLabel.textContent = "Play our song";
});

// PHOTO SLIDERS
const sliders = {
    outdoor: 0,
    indoor: 0
};

function updateSlider(type) {
    const track = document.getElementById(type + "Track");
    const dotsContainer = document.getElementById(type + "Dots");

    if (!track || !dotsContainer) return;

    const images = track.querySelectorAll("img");

    if (!images.length) return;

    sliders[type] = Math.max(
        0,
        Math.min(sliders[type], images.length - 1)
    );

    const currentImage = images[sliders[type]];

   track.style.transform =
    `translateX(-${sliders[type] * 100}%)`;

    images.forEach((img, i) => img.classList.toggle("active", i === sliders[type]));
    if (currentImage.naturalWidth) {
        track.parentElement.style.setProperty("--r", currentImage.naturalWidth / currentImage.naturalHeight);
    }

    dotsContainer.innerHTML = "";

    images.forEach((image, index) => {
        const dot = document.createElement("button");

        dot.type = "button";

        dot.className =
            "dot" + (index === sliders[type] ? " active" : "");

        dot.setAttribute(
            "aria-label",
            `Show ${type} photo ${index + 1}`
        );

        dot.addEventListener("click", () => {
            sliders[type] = index;
            updateSlider(type);
        });

        dotsContainer.appendChild(dot);
    });
}

function moveSlide(type, direction) {
    const track = document.getElementById(type + "Track");

    if (!track) return;

    const images = track.querySelectorAll("img");

    if (!images.length) return;

    sliders[type] =
        (sliders[type] + direction + images.length) % images.length;

    updateSlider(type);
}

// LIGHTBOX
let lightboxType = "outdoor";
let lightboxIndex = 0;

document.querySelectorAll(".slider-track img").forEach((image) => {
    image.addEventListener("click", () => {
        const track = image.parentElement;

        lightboxType = track.id.replace("Track", "");
        lightboxIndex = Array.from(track.children).indexOf(image);

        showLightbox();
    });
});

function showLightbox() {
    const images = document.querySelectorAll(
        "#" + lightboxType + "Track img"
    );

    if (!images.length) return;

    document.getElementById("lightboxImage").src =
        images[lightboxIndex].src;

    document.getElementById("lightbox").classList.add("show");
    document.body.classList.add("lightbox-open");
}

function changeLightbox(direction) {
    const images = document.querySelectorAll(
        "#" + lightboxType + "Track img"
    );

    if (!images.length) return;

    lightboxIndex =
        (lightboxIndex + direction + images.length) % images.length;

    showLightbox();
}

function closeLightbox() {
    document.getElementById("lightbox").classList.remove("show");
    document.body.classList.remove("lightbox-open");
}

document.getElementById("lightbox").addEventListener("click", (event) => {
    if (event.target.id === "lightbox") {
        closeLightbox();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeLightbox();
    }
});

// LOCATION
function getDirections() {
    window.open(wedding.mapLink, "_blank", "noopener,noreferrer");
}

async function copyAddress() {
    try {
        await navigator.clipboard.writeText(wedding.venue);
        alert("Wedding address copied!");
    } catch (error) {
        alert("Please copy this address: " + wedding.venue);
    }
}

// CALENDAR
function eventDateTimeUTC(time) {
    const local = new Date(
        `${wedding.date}T${time}:00+03:00`
    );

    return local.toISOString()
        .replace(/[-:]/g, "")
        .replace(/\.\d{3}/, "");
}

function addGoogleCalendar() {
    const start = eventDateTimeUTC(wedding.startTime);
    const end = eventDateTimeUTC(wedding.endTime);

    const url = new URL(
        "https://calendar.google.com/calendar/render"
    );

    url.searchParams.set("action", "TEMPLATE");
    url.searchParams.set("text", "Biruk & Hiwot Wedding");
    url.searchParams.set("dates", `${start}/${end}`);
    url.searchParams.set("location", wedding.venue);

    url.searchParams.set(
        "details",
        "Join us to celebrate Biruk & Hiwot!"
    );

    window.open(url.toString(), "_blank", "noopener,noreferrer");
}

function downloadCalendar() {
    const start = eventDateTimeUTC(wedding.startTime);
    const end = eventDateTimeUTC(wedding.endTime);

    const stamp = new Date().toISOString()
        .replace(/[-:]/g, "")
        .replace(/\.\d{3}/, "");

    const escapeICS = (value) =>
        value.replace(/\\/g, "\\\\")
            .replace(/,/g, "\\,")
            .replace(/;/g, "\\;")
            .replace(/\n/g, "\\n");

    const calendar = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Biruk and Hiwot//Wedding Invitation//EN",
        "CALSCALE:GREGORIAN",
        "BEGIN:VEVENT",
        "UID:biruk-hiwot-wedding-20270131@invitation",
        `DTSTAMP:${stamp}`,
        `DTSTART:${start}`,
        `DTEND:${end}`,
        "SUMMARY:Biruk & Hiwot Wedding",
        `LOCATION:${escapeICS(wedding.venue)}`,
        "DESCRIPTION:Join us to celebrate Biruk and Hiwot!",
        "END:VEVENT",
        "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob(
        [calendar],
        { type: "text/calendar;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Biruk-Hiwot-Wedding.ics";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// FAVORITES
function toggleFavorite() {
    const button = document.getElementById("favoriteButton");

    const saved =
        localStorage.getItem("birukHiwotFavorite") === "true";

    localStorage.setItem(
        "birukHiwotFavorite",
        String(!saved)
    );

    button.textContent = saved
        ? "♡ ADD TO FAVORITES"
        : "♥ ADDED TO FAVORITES";
}

if (localStorage.getItem("birukHiwotFavorite") === "true") {
    document.getElementById("favoriteButton").textContent =
        "♥ ADDED TO FAVORITES";
}

// SHARE INVITATION
async function shareEvent() {
    const shareData = {
        title: "Biruk & Hiwot Wedding",
        text: "You are invited to celebrate Biruk & Hiwot's wedding!",
        url: window.location.origin + window.location.pathname
    };

    if (navigator.share) {
        try {
            await navigator.share(shareData);
        } catch (error) {
            // Sharing was cancelled.
        }
    } else {
        try {
            await navigator.clipboard.writeText(
                window.location.href
            );

            alert("Invitation link copied!");
        } catch (error) {
            alert("Copy the website address from your browser.");
        }
    }
}

// WEDDING COUNTDOWN
const weddingDate = new Date(
    "2027-01-31T13:00:00+03:00"
).getTime();

let countdownTimer;

function updateCountdown() {
    const distance = weddingDate - Date.now();

    if (distance <= 0) {
        document.querySelector(".countdown-section").innerHTML =
            "<h2>Today is our special day! ❤️</h2>";

        if (countdownTimer) {
            clearInterval(countdownTimer);
        }

        return;
    }

    document.getElementById("days").textContent =
        Math.floor(distance / (1000 * 60 * 60 * 24));

    document.getElementById("hours").textContent =
        Math.floor((distance / (1000 * 60 * 60)) % 24);

    document.getElementById("minutes").textContent =
        Math.floor((distance / (1000 * 60)) % 60);

    document.getElementById("seconds").textContent =
        Math.floor((distance / 1000) % 60);
}

updateCountdown();

countdownTimer = setInterval(updateCountdown, 1000);

// INITIALIZE BOTH SLIDERS AFTER PAGE LOAD
window.addEventListener("load", () => {
    updateSlider("outdoor");
    updateSlider("indoor");
});

window.addEventListener("resize", () => {
    updateSlider("outdoor");
    updateSlider("indoor");
});

// ===== CINEMATIC EXTRAS =====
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
const bits = Array.from({ length: innerWidth < 650 ? 18 : 32 }, () => ({
    x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.5, s: .0004 + Math.random() * .001
}));
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!still) (function draw(t = 0) {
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
    box.parentElement.addEventListener("click", () => last = Date.now());
    box.querySelectorAll("img").forEach(img => img.addEventListener("load", () => updateSlider(type)));
    box.addEventListener("touchstart", e => { startX = e.touches[0].clientX; last = Date.now(); }, { passive: true });
    box.addEventListener("touchend", e => {
        const d = e.changedTouches[0].clientX - startX;
        if (Math.abs(d) > 40) moveSlide(type, d < 0 ? 1 : -1);
    });
    setInterval(() => { if (!still && !document.hidden && !document.body.classList.contains("lightbox-open") && Date.now() - last > 8000) moveSlide(type, 1); }, 4500);
});

// Retry with the other extension case (GitHub Pages is case-sensitive)
document.querySelectorAll("img[src^='IMAGES/']").forEach(img => {
    const retry = () => {
        img.onerror = null;
        img.src = img.getAttribute("src").replace(/\.(jpg)$/i, (m, e) => "." + (e === "jpg" ? "JPG" : "jpg"));
    };
    img.onerror = retry;
    if (img.complete && !img.naturalWidth) retry();
});

// Build the 3D ring from stacked layers
for (let z = -8; z <= 8; z += 2) {
    const layer = document.createElement("b");
    layer.style.transform = `translateZ(${z}px)`;
    document.getElementById("ring").prepend(layer);
}

// Skip intro
document.querySelector(".skip").addEventListener("click", event => {
    document.getElementById("opening").classList.add("skipped");
    event.target.hidden = true;
});

// Hero parallax
addEventListener("scroll", () => {
    if (!still && scrollY < innerHeight * 2.5) {
        const hero = document.querySelector(".hero");
        hero.style.setProperty("--par", `${hero.getBoundingClientRect().top * -0.05}px`);
    }
}, { passive: true });

// Lightbox: arrow keys and swipe
document.addEventListener("keydown", e => {
    if (!document.body.classList.contains("lightbox-open")) return;
    if (e.key === "ArrowLeft") changeLightbox(-1);
    if (e.key === "ArrowRight") changeLightbox(1);
});
let lightX = 0;
const box = document.getElementById("lightbox");
box.addEventListener("touchstart", e => lightX = e.touches[0].clientX, { passive: true });
box.addEventListener("touchend", e => {
    const d = e.changedTouches[0].clientX - lightX;
    if (Math.abs(d) > 40) changeLightbox(d < 0 ? 1 : -1);
});
