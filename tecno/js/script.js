document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        navbar.classList.add('navbar-scrolled');
      } else {
        navbar.classList.remove('navbar-scrolled');
      }
    });
  });
  
  
  
  // Hero carousel auto-play
  document.addEventListener("DOMContentLoaded", function () {
    const heroCarousel = document.querySelector("#heroCarousel");
    if (heroCarousel) {
      new bootstrap.Carousel(heroCarousel, {
        interval: 3000, // 3 second per slide
        ride: "carousel"
      });
    }
  });

  
  // Logo carousel auto-play
  const logoCarousel = document.querySelector('#logoCarousel');
  if (logoCarousel) {
    new bootstrap.Carousel(logoCarousel, {
      interval: 2000,
      ride: 'carousel'
    });
  }

  const track = document.querySelector('.logo-track');

// Clone for infinite scroll
const clone = track.cloneNode(true);
track.parentElement.appendChild(clone);

clone.style.position = "absolute";
clone.style.top = "0";
clone.style.left = track.scrollWidth + 80 + "px";  // ✅ add gap after original

let pos1 = 0, pos2 = track.scrollWidth + 80; // ✅ start clone after a gap
function animate() {
  let speed = window.innerWidth < 576 ? 0.5 : 1.2; // px per frame
  pos1 -= speed;
  pos2 -= speed;

  if (pos1 <= -(track.scrollWidth + 80)) pos1 = pos2 + track.scrollWidth + 80;
  if (pos2 <= -(track.scrollWidth + 80)) pos2 = pos1 + track.scrollWidth + 80;

  track.style.transform = `translateX(${pos1}px)`;
  clone.style.transform = `translateX(${pos2}px)`;

  requestAnimationFrame(animate);
}
animate();
  
  // Footer year
  document.getElementById('year').textContent = new Date().getFullYear();
  
  // AOS init
  AOS.init({
    duration: 800,
    once: true
  });