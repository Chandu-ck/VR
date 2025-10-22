const track = document.querySelector(".carousel-track");
const slides = Array.from(track.children);
let index = 0;

function slideCarousel() {
  const slideWidth = slides[0].getBoundingClientRect().width;
  index = (index + 1) % slides.length;
  track.style.transform = `translateX(-${slideWidth * index}px)`;
}

// Auto slide every 3 seconds
setInterval(slideCarousel, 3000);

// Resize adjustment on window resize
window.addEventListener("resize", () => {
  track.style.transform = `translateX(-${slides[0].getBoundingClientRect().width * index}px)`;
});
