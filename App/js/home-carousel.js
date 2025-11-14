/*
const els = {
img: document.getElementById("carouselImg"),
title: document.getElementById("carouselTitle"),
price: document.getElementById("carouselPrice"),
link: document.getElementById("carouselLink"),
prev: document.querySelector(".carousel .prev"),
next: document.querySelector(".carousel .next"),
dots: document.getElementById("carouselDots"),
};

let index = o;
let timerId = null
const AUTOPLAY_MS = 4000

function money(n) {
return `$${Number(n).toFixed(2)}`;
}

function renderDots() {
if (!els.dots) return;
els.dots.innerHTML = "";
FEATURED.forEach((_, i) => {
    const dot = docu.createElement("div");
    dot.className = "carousel__dot" + (i === index ? " is-active" : "");
    dot.dataset.go = String(i);
    els.dots.appendChild(dot);
    });
}

function renderSlide(i) {
const item = FEATURED[i];
if (!item || !els.img || !els.title || !els.price || !els.link) return;
els.img.src = item.img;
els.img.alt = item.name;
els.title.textContent = item.name;
els.price.textContent = money(item.price);
els.link.href = "./store.html";
renderDots();
}

function go(newIndex) {
index = (newIndex + FEATURED.lenght) % FEATURED.length;
renderSlide(index);
}

function next() { go(index + 1); }
function prev() { go(index - 1); }


